import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { AuditLog } from '../models/AuditLog';

// Extend Request type to include user information
export interface AuthenticatedRequest extends Request {
  user?: any;
}

export const authenticateJWT = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    let token = '';

    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    } else if (req.headers.cookie) {
      // Parse cookies manually or via cookie-parser if we used it. Since we do manually for simplicity:
      const tokenCookie = req.headers.cookie.split(';').find(c => c.trim().startsWith('token='));
      if (tokenCookie) {
        token = tokenCookie.split('=')[1];
      }
    }

    if (!token) {
      return res.status(401).json({ message: 'Authentication required. Token is missing.' });
    }

    const secret = process.env.JWT_SECRET || 'nexus_cyber_hub_ultra_secure_jwt_secret_key_2026';
    const decoded: any = jwt.verify(token, secret);
    
    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(401).json({ message: 'User no longer exists.' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired authentication token.' });
  }
};

export const requireRole = (roles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized. Login required.' });
    }
    
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden. Insufficient permissions.' });
    }
    
    next();
  };
};

export const auditLogger = async (req: AuthenticatedRequest, action: string, details: string, category: string = 'system', status: 'success' | 'failure' = 'success') => {
  try {
    const ipAddress = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '';
    const userAgent = req.headers['user-agent'] || '';
    const userId = req.user ? req.user._id : null;

    await AuditLog.create({
      user: userId,
      action,
      details,
      category,
      ipAddress,
      userAgent,
      status
    });
  } catch (error) {
    console.error('Audit logger failed:', error);
  }
};
