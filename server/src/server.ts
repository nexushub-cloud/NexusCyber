import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoSanitize from 'express-mongo-sanitize';
import dotenv from 'dotenv';
import { connectDB } from './config/db';

// Import Route Handlers
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';
import toolsRoutes from './routes/tools.routes';
import blogRoutes from './routes/blog.routes';
import shopRoutes from './routes/shop.routes';
import adminRoutes from './routes/admin.routes';

// Load Environment Variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

// ---------------- MIDDLEWARES ----------------

// Helmet helps secure Express apps by setting various HTTP headers
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
  contentSecurityPolicy: false // Disabled for ease of assets loading in development
}));

// CORS Configuration
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}));

// Body parser
app.use(express.json({ limit: '10mb' })); // Support base64 image uploads
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Sanitize data against NoSQL query injection
app.use(mongoSanitize());

// Prevent XSS attacks (custom or imported sanitizer)
const xss = require('xss-clean');
app.use(xss());

// Global Rate Limiting (Prevent DDoS/brute forcing)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: { message: 'Too many requests from this IP, please try again after 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false
});
app.use('/api/', limiter);

// Stricter rate limiting on Auth routes (login/register/change-password)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 30, // Max 30 attempts per IP
  message: { message: 'Too many authentication attempts. Please wait 15 minutes.' }
});
app.use('/api/auth/', authLimiter);

// ---------------- ROUTING ----------------

// Base API route
app.get('/', (req: Request, res: Response) => {
  res.json({
    status: 'online',
    message: 'Welcome to NexusCyber Hub Secure REST API',
    version: '1.0.0'
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/tools', toolsRoutes);
app.use('/api/blog', blogRoutes);
app.use('/api/shop', shopRoutes);
app.use('/api/admin', adminRoutes);

// ---------------- ERROR HANDLING ----------------

// Handle 404 Routes
app.use((req: Request, res: Response, next: NextFunction) => {
  res.status(404).json({ message: 'Requested endpoint not found.' });
});

// Central Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Unhandled Error:', err);
  const status = err.statusCode || 500;
  res.status(status).json({
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// ---------------- START SERVER ----------------
app.listen(PORT, () => {
  console.log(`[SYSTEM] Server running on port ${PORT} in ${process.env.NODE_ENV} mode.`);
});
