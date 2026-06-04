import { Router, Request, Response } from 'express';
import dns from 'dns';
import net from 'net';
import tls from 'tls';
import https from 'https';

const router = Router();

// Helper to check domain validity
const isValidDomain = (domain: string) => {
  const regex = /^(?!:\/\/)([a-zA-Z0-9-_]+\.)*[a-zA-Z0-9][a-zA-Z0-9-_]+\.[a-zA-Z]{2,11}?$/;
  return regex.test(domain);
};

// DNS Lookup Route
router.post('/dns-lookup', async (req: Request, res: Response) => {
  try {
    const { domain } = req.body;
    if (!domain || !isValidDomain(domain)) {
      return res.status(400).json({ message: 'Invalid domain name format.' });
    }

    const records: { [key: string]: any } = {};

    // Standard lookup promises
    const resolveDns = (type: 'A' | 'AAAA' | 'MX' | 'TXT' | 'NS' | 'CNAME') => {
      return new Promise((resolve) => {
        if (type === 'A') {
          dns.resolve4(domain, (err, addresses) => resolve(err ? [] : addresses));
        } else if (type === 'AAAA') {
          dns.resolve6(domain, (err, addresses) => resolve(err ? [] : addresses));
        } else if (type === 'MX') {
          dns.resolveMx(domain, (err, addresses) => resolve(err ? [] : addresses));
        } else if (type === 'TXT') {
          dns.resolveTxt(domain, (err, addresses) => resolve(err ? [] : addresses));
        } else if (type === 'NS') {
          dns.resolveNs(domain, (err, addresses) => resolve(err ? [] : addresses));
        } else if (type === 'CNAME') {
          dns.resolveCname(domain, (err, addresses) => resolve(err ? [] : addresses));
        }
      });
    };

    records.A = await resolveDns('A');
    records.AAAA = await resolveDns('AAAA');
    records.MX = await resolveDns('MX');
    records.TXT = await resolveDns('TXT');
    records.NS = await resolveDns('NS');
    records.CNAME = await resolveDns('CNAME');

    return res.json({ domain, records });
  } catch (error: any) {
    return res.status(500).json({ message: error.message || 'Error resolving DNS records.' });
  }
});

// WHOIS Lookup (Raw TCP socket connection to WHOIS server)
router.post('/whois-lookup', async (req: Request, res: Response) => {
  const { domain } = req.body;
  if (!domain || !isValidDomain(domain)) {
    return res.status(400).json({ message: 'Invalid domain name format.' });
  }

  // Connect to whois.iana.org to find registrar WHOIS server or query directly
  let targetWhoisServer = 'whois.iana.org';
  if (domain.endsWith('.com') || domain.endsWith('.net')) {
    targetWhoisServer = 'whois.verisign-grs.com';
  } else if (domain.endsWith('.org')) {
    targetWhoisServer = 'whois.pir.org';
  } else if (domain.endsWith('.io')) {
    targetWhoisServer = 'whois.nic.io';
  }

  const queryWhois = (server: string, query: string): Promise<string> => {
    return new Promise((resolve, reject) => {
      const socket = net.connect(43, server, () => {
        socket.write(query + '\r\n');
      });

      let buffer = '';
      socket.setEncoding('utf8');

      socket.on('data', (data) => {
        buffer += data;
      });

      socket.on('end', () => {
        resolve(buffer);
      });

      socket.on('error', (err) => {
        reject(err);
      });

      // Timeout safety
      setTimeout(() => {
        socket.destroy();
        resolve(buffer || 'Whois request timed out.');
      }, 5000);
    });
  };

  try {
    const rawData = await queryWhois(targetWhoisServer, domain);
    
    // If Verisign returns details, parse out some basic info, else return raw
    const lines = rawData.split('\n');
    const parsed: any = {};
    lines.forEach(line => {
      if (line.includes(': ')) {
        const parts = line.split(': ');
        const key = parts[0].trim();
        const value = parts.slice(1).join(': ').trim();
        if (key && value && !key.startsWith('%') && !key.startsWith('>>>')) {
          parsed[key] = value;
        }
      }
    });

    return res.json({ domain, raw: rawData, info: parsed });
  } catch (error: any) {
    return res.status(500).json({ message: 'Whois connection failed: ' + error.message });
  }
});

// SSL Certificate Checker
router.post('/ssl-check', async (req: Request, res: Response) => {
  const { domain } = req.body;
  if (!domain || !isValidDomain(domain)) {
    return res.status(400).json({ message: 'Invalid domain name format.' });
  }

  try {
    const options = {
      host: domain,
      port: 443,
      method: 'GET',
      rejectUnauthorized: false // we want to inspect invalid certificates too!
    };

    const reqSsl = https.request(options, (sslRes) => {
      const socket = sslRes.socket as tls.TLSSocket;
      const cert = socket.getPeerCertificate();

      if (!cert || Object.keys(cert).length === 0) {
        return res.status(400).json({ message: 'Failed to retrieve SSL certificate details. Ensure host supports HTTPS.' });
      }

      const validFrom = cert.valid_from ? new Date(cert.valid_from) : null;
      const validTo = cert.valid_to ? new Date(cert.valid_to) : null;
      const now = new Date();
      const isValid = validFrom && validTo && now >= validFrom && now <= validTo;

      return res.json({
        domain,
        subject: cert.subject,
        issuer: cert.issuer,
        validFrom,
        validTo,
        isValid,
        serialNumber: cert.serialNumber,
        fingerprint: cert.fingerprint
      });
    });

    reqSsl.on('error', (err) => {
      res.status(500).json({ message: 'SSL handshake error: ' + err.message });
    });

    reqSsl.end();
  } catch (error: any) {
    return res.status(500).json({ message: 'Failed SSL Lookup: ' + error.message });
  }
});

// HTTP Header and Security Headers checker
router.post('/headers-check', async (req: Request, res: Response) => {
  const { domain } = req.body;
  if (!domain || !isValidDomain(domain)) {
    return res.status(400).json({ message: 'Invalid domain name format.' });
  }

  // Prepend protocol if missing for HTTP request
  const url = domain.startsWith('http') ? domain : `https://${domain}`;

  try {
    const parsedUrl = new URL(url);
    const options = {
      method: 'HEAD',
      host: parsedUrl.hostname,
      path: parsedUrl.pathname + parsedUrl.search,
      timeout: 5000,
      headers: {
        'User-Agent': 'NexusCyberHub-SecurityScanner/1.0'
      }
    };

    const client = url.startsWith('https') ? https : require('http');

    const checkReq = client.request(options, (checkRes: any) => {
      const headers = checkRes.headers;
      
      // Analyze security headers
      const securityHeaders = {
        'Content-Security-Policy': {
          present: !!headers['content-security-policy'],
          value: headers['content-security-policy'] || ''
        },
        'Strict-Transport-Security': {
          present: !!headers['strict-transport-security'],
          value: headers['strict-transport-security'] || ''
        },
        'X-Frame-Options': {
          present: !!headers['x-frame-options'],
          value: headers['x-frame-options'] || ''
        },
        'X-Content-Type-Options': {
          present: !!headers['x-content-type-options'],
          value: headers['x-content-type-options'] || ''
        },
        'Referrer-Policy': {
          present: !!headers['referrer-policy'],
          value: headers['referrer-policy'] || ''
        }
      };

      let score = 0;
      Object.values(securityHeaders).forEach(h => {
        if (h.present) score += 20;
      });

      return res.json({
        domain: parsedUrl.hostname,
        allHeaders: headers,
        securityHeaders,
        score
      });
    });

    checkReq.on('error', (err: any) => {
      res.status(500).json({ message: 'HTTP Request failed: ' + err.message });
    });

    checkReq.end();
  } catch (error: any) {
    return res.status(500).json({ message: 'Network request error: ' + error.message });
  }
});

export default router;
