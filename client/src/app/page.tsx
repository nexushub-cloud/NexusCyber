"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Terminal, Shield, Cpu, Users, FileCode, Hammer, Eye, ShoppingCart, BookOpen } from "lucide-react";
import API from "../services/api";

interface GeoInfo {
  ip: string;
  country: string;
  city: string;
  org: string;
  browser: string;
  device: string;
}

export default function Home() {
  const [geo, setGeo] = useState<GeoInfo>({
    ip: "Detecting...",
    country: "Locating...",
    city: "Scanning...",
    org: "Resolving...",
    browser: "Analyzing...",
    device: "Analyzing...",
  });

  const [stats, setStats] = useState({
    users: 1420,
    files: 28945,
    tools: 34,
    online: 47
  });

  useEffect(() => {
    // Detect visitor client-side details
    const detectClient = async () => {
      let ip = "127.0.0.1";
      let country = "Vietnam";
      let city = "Hanoi";
      let org = "Local Loopback";

      try {
        const response = await fetch("https://ipapi.co/json/");
        if (response.ok) {
          const data = await response.json();
          ip = data.ip || ip;
          country = data.country_name || country;
          city = data.city || city;
          org = data.org || org;
        }
      } catch (e) {
        // Fallback if blocked
      }

      // Analyze agent
      const ua = navigator.userAgent;
      const browser = ua.includes("Chrome") ? "Chrome" : ua.includes("Firefox") ? "Firefox" : ua.includes("Safari") ? "Safari" : "Unknown Browser";
      const device = /Mobi|Android|iPhone/i.test(ua) ? "Mobile Node" : "Desktop Node";

      setGeo({ ip, country, city, org, browser, device });
    };

    detectClient();

    // Fetch actual database count if backend is online
    const fetchStats = async () => {
      try {
        const res = await API.get("/admin/stats");
        if (res.data && res.data.summary) {
          setStats({
            users: res.data.summary.totalUsers || 1420,
            files: 28945 + (res.data.summary.totalOrders * 5),
            tools: 34,
            online: Math.floor(20 + Math.random() * 40)
          });
        }
      } catch (e) {
        // use fallback defaults
      }
    };
    fetchStats();

    // Randomize online counter slightly for live feel
    const interval = setInterval(() => {
      setStats((prev) => ({
        ...prev,
        online: Math.max(10, prev.online + Math.floor(Math.random() * 5 - 2))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-12"
    >
      {/* Hero Section */}
      <motion.section variants={itemVariants} className="text-center py-12 relative overflow-hidden">
        {/* Banner Title */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight font-mono mb-4">
          OPERATIONAL HUB FOR <br />
          <span className="bg-gradient-to-r from-cyber-cyan via-cyber-green to-cyber-cyan bg-clip-text text-transparent text-neon-cyan">
            CYBERNETIC SYSTEMS
          </span>
        </h1>
        <p className="text-sm md:text-base text-gray-400 font-mono max-w-2xl mx-auto leading-relaxed mb-8">
          Welcome to the control console. Run security headers scans, encode cryptography keys, convert binary logs, or exchange config assets inside a secure sandboxed sandbox environment.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link
            href="/tools"
            className="px-6 py-2.5 bg-cyber-cyan text-black font-mono text-xs font-bold rounded shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:shadow-[0_0_25px_rgba(0,240,255,0.7)] transition-all hover:scale-[1.02]"
          >
            LAUCH OPERATIONS
          </Link>
          <Link
            href="/shop"
            className="px-6 py-2.5 border border-cyber-magenta/40 text-cyber-magenta hover:bg-cyber-magenta/10 font-mono text-xs font-bold rounded transition-all hover:scale-[1.02] shadow-[0_0_10px_rgba(255,0,127,0.15)]"
          >
            SOURCE STORES
          </Link>
        </div>
      </motion.section>

      {/* Visitor Cybernetic Geolocation Diagnostics */}
      <motion.section variants={itemVariants} className="glass-panel p-6 rounded relative overflow-hidden border-cyber-cyan/30 shadow-[0_0_20px_rgba(0,240,255,0.05)]">
        <div className="absolute top-0 right-0 p-2 font-mono text-[9px] text-cyber-cyan/50 tracking-wider">
          NODE DIAGNOSTICS: RUNNING
        </div>
        <h2 className="font-mono text-sm font-bold text-cyber-cyan mb-4 flex items-center gap-2">
          <Terminal size={16} />
          VISITOR DECRYPTED METADATA
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-xs font-mono">
          <div className="bg-black/40 border border-white/5 p-3 rounded">
            <div className="text-gray-500 mb-1">TARGET IP</div>
            <div className="text-cyber-green text-neon-green truncate">{geo.ip}</div>
          </div>
          <div className="bg-black/40 border border-white/5 p-3 rounded">
            <div className="text-gray-500 mb-1">COUNTRY</div>
            <div className="text-white truncate">{geo.country}</div>
          </div>
          <div className="bg-black/40 border border-white/5 p-3 rounded">
            <div className="text-gray-500 mb-1">CITY</div>
            <div className="text-white truncate">{geo.city}</div>
          </div>
          <div className="bg-black/40 border border-white/5 p-3 rounded">
            <div className="text-gray-500 mb-1">NETWORK ISP</div>
            <div className="text-white truncate">{geo.org}</div>
          </div>
          <div className="bg-black/40 border border-white/5 p-3 rounded">
            <div className="text-gray-500 mb-1">BROWSER</div>
            <div className="text-cyber-cyan truncate">{geo.browser}</div>
          </div>
          <div className="bg-black/40 border border-white/5 p-3 rounded">
            <div className="text-gray-500 mb-1">DEVICE TYPE</div>
            <div className="text-cyber-magenta truncate">{geo.device}</div>
          </div>
        </div>
      </motion.section>

      {/* Global Metrics Counters */}
      <motion.section variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded border-white/5 text-center flex flex-col items-center justify-center">
          <Users className="text-cyber-cyan mb-2" size={24} />
          <div className="font-mono text-3xl font-black text-white">{stats.users}</div>
          <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mt-1">TOTAL USERS</div>
        </div>
        <div className="glass-panel p-5 rounded border-white/5 text-center flex flex-col items-center justify-center">
          <FileCode className="text-cyber-green mb-2" size={24} />
          <div className="font-mono text-3xl font-black text-white">{stats.files.toLocaleString()}</div>
          <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mt-1">LOGS ARCHIVED</div>
        </div>
        <div className="glass-panel p-5 rounded border-white/5 text-center flex flex-col items-center justify-center">
          <Hammer className="text-cyber-amber mb-2" size={24} />
          <div className="font-mono text-3xl font-black text-white">{stats.tools}</div>
          <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mt-1">CORE UTILITIES</div>
        </div>
        <div className="glass-panel p-5 rounded border-cyber-green/30 text-center flex flex-col items-center justify-center relative shadow-[0_0_15px_rgba(0,255,102,0.05)]">
          <div className="absolute top-2 right-2 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-green opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-green"></span>
          </div>
          <Cpu className="text-cyber-green mb-2" size={24} />
          <div className="font-mono text-3xl font-black text-cyber-green text-neon-green">{stats.online}</div>
          <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mt-1">ONLINE NODES</div>
        </div>
      </motion.section>

      {/* Operations Quick Map */}
      <motion.section variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="glass-panel p-6 rounded flex flex-col border-cyber-cyan/20">
          <Hammer className="text-cyber-cyan w-8 h-8 mb-4 filter drop-shadow-[0_0_5px_rgba(0,240,255,0.4)]" />
          <h3 className="font-mono font-bold text-base text-white mb-2">Cryptography & Files</h3>
          <p className="text-xs text-gray-400 font-mono mb-6 leading-relaxed">
            Quickly convert image files, filter file extensions, compute MD5 and SHA256 hashes, generate passwords or dynamic payment VietQR barcodes instantly.
          </p>
          <Link
            href="/tools"
            className="mt-auto inline-flex items-center gap-1 text-xs font-mono text-cyber-cyan hover:underline hover:text-neon-cyan"
          >
            Launch Toolkit &gt;
          </Link>
        </div>
        
        {/* Card 2 */}
        <div className="glass-panel p-6 rounded flex flex-col border-cyber-magenta/20">
          <Shield className="text-cyber-magenta w-8 h-8 mb-4 filter drop-shadow-[0_0_5px_rgba(255,0,127,0.4)]" />
          <h3 className="font-mono font-bold text-base text-white mb-2">Security Inspections</h3>
          <p className="text-xs text-gray-400 font-mono mb-6 leading-relaxed">
            Audit HTTP response headers, trace domain registrar WHOIS lookups, query DNS registers, verify SSL certificates, and check target defense parameters.
          </p>
          <Link
            href="/security"
            className="mt-auto inline-flex items-center gap-1 text-xs font-mono text-cyber-magenta hover:underline hover:text-neon-magenta"
          >
            Run Scan Audit &gt;
          </Link>
        </div>

        {/* Card 3 */}
        <div className="glass-panel p-6 rounded flex flex-col border-cyber-green/20">
          <BookOpen className="text-cyber-green w-8 h-8 mb-4 filter drop-shadow-[0_0_5px_rgba(0,255,102,0.4)]" />
          <h3 className="font-mono font-bold text-base text-white mb-2">Operations Database</h3>
          <p className="text-xs text-gray-400 font-mono mb-6 leading-relaxed">
            Read cybersecurity analyses, developer tutorials, UI/UX guides, or discuss tech challenges with community nodes via blog comments.
          </p>
          <Link
            href="/knowledge"
            className="mt-auto inline-flex items-center gap-1 text-xs font-mono text-cyber-green hover:underline hover:text-neon-green"
          >
            Access Database &gt;
          </Link>
        </div>
      </motion.section>
    </motion.div>
  );
}
