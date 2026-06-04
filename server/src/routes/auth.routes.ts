import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { authenticateJWT, auditLogger, AuthenticatedRequest } from '../middlewares/security';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'nexus_cyber_hub_ultra_secure_jwt_secret_key_2026';

// Register User
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Please provide username, email, and password.' });
    }

    const emailExists = await User.findOne({ email });
    if (emailExists) {
      return res.status(400).json({ message: 'Email is already registered.' });
    }

    const usernameExists = await User.findOne({ username });
    if (usernameExists) {
      return res.status(400).json({ message: 'Username is already taken.' });
    }

    // Passwords are encrypted
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Default first user to super-admin so user can test the admin panel
    const userCount = await User.countDocuments();
    const role = userCount === 0 ? 'super-admin' : 'user';

    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      role
    });

    await auditLogger(req as any, 'User Registration', `Registered new user: ${username} (Role: ${role})`, 'security');

    // Sign Token
    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.cookie('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production' });

    return res.status(201).json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        avatar: user.avatar
      }
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message || 'Server error during registration.' });
  }
});

// Login User
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Please enter email and password.' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password.' });
    }

    // Save Login History
    const ip = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '';
    const userAgent = req.headers['user-agent'] || '';
    
    // Quick parser for browser/device info from User Agent (mocking basic info or parsing strings)
    const browser = userAgent.includes('Chrome') ? 'Chrome' : userAgent.includes('Firefox') ? 'Firefox' : userAgent.includes('Safari') ? 'Safari' : 'Unknown';
    const device = userAgent.includes('Mobi') ? 'Mobile' : 'Desktop';

    user.loginHistory.push({
      ip,
      device,
      browser,
      country: 'Vietnam', // Static for local demo or get from header
      city: 'Hanoi',
      timestamp: new Date()
    });
    
    await user.save();

    await auditLogger({ user } as any, 'User Login', `Logged in user: ${user.username}`, 'security');

    // Sign Token
    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.cookie('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production' });

    return res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        bio: user.bio
      }
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message || 'Server error during login.' });
  }
});

// Me (Get profile)
router.get('/me', authenticateJWT, async (req: AuthenticatedRequest, res: Response) => {
  return res.json({ user: req.user });
});

// Mock Social Logins (Google, Discord, Github)
router.post('/oauth-simulator', async (req: Request, res: Response) => {
  try {
    const { provider, email, name, id } = req.body;
    if (!provider || !email) {
      return res.status(400).json({ message: 'OAuth details incomplete' });
    }

    let user = await User.findOne({ email });
    if (!user) {
      const username = `${provider}_${name.replace(/\s+/g, '').toLowerCase()}_${Math.floor(1000 + Math.random() * 9000)}`;
      const randomPassword = await bcrypt.hash(Math.random().toString(36), 10);
      user = await User.create({
        username,
        email,
        password: randomPassword,
        avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${username}`
      });
      await auditLogger({ user } as any, 'OAuth Registration', `Created account via ${provider}: ${username}`, 'security');
    }

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    return res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        avatar: user.avatar
      }
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

export default router;
