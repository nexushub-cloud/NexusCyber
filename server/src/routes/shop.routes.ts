import { Router, Request, Response } from 'express';
import { Product } from '../models/Product';
import { Order } from '../models/Order';
import { authenticateJWT, auditLogger, AuthenticatedRequest } from '../middlewares/security';

const router = Router();

// Get all products
router.get('/products', async (req: Request, res: Response) => {
  try {
    const products = await Product.find({});
    return res.json(products);
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

// Seed Shop Products
router.post('/seed', async (req: Request, res: Response) => {
  try {
    const count = await Product.countDocuments();
    if (count > 0) return res.json({ message: 'Products already exist.' });

    const demoProducts = [
      {
        name: 'NexusCyber Premium Membership (1 Month)',
        description: 'Access exclusive pentesting tools, advanced developers templates, and high-tier cybersecurity documentations.',
        price: 99000, // 99k VND
        category: 'premium-membership',
        coverImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=60',
        downloadUrl: 'https://nexuscyberhub.com/downloads/premium-welcome.pdf',
        demoUrl: ''
      },
      {
        name: 'React Cyberpunk Dashboard Template',
        description: 'Complete dashboard built in Next.js + Tailwind + Framer Motion. Ideal for cyber operations center or custom technology portals.',
        price: 199000, // 199k VND
        category: 'source-code',
        coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60',
        downloadUrl: 'https://nexuscyberhub.com/downloads/react-cyber-dashboard.zip',
        demoUrl: 'http://localhost:3000'
      },
      {
        name: 'Secure Node.js API Boilerplate',
        description: 'Production-ready Express server pre-configured with Helmet, rate limiters, JWT role management, and Audit logs system.',
        price: 149000, // 149k VND
        category: 'source-code',
        coverImage: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=800&auto=format&fit=crop&q=60',
        downloadUrl: 'https://nexuscyberhub.com/downloads/node-secure-api.zip',
        demoUrl: ''
      }
    ];

    await Product.insertMany(demoProducts);
    return res.json({ message: 'Seeded shop products successfully.' });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

// Checkout (Create Order)
router.post('/checkout', authenticateJWT, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { productId, paymentMethod } = req.body;
    if (!productId || !paymentMethod) {
      return res.status(400).json({ message: 'Product ID and Payment Method are required.' });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found.' });

    const txnRef = `TXN${Date.now()}${Math.floor(100 + Math.random() * 900)}`;

    // Generate dynamic VietQR URL (Vietcombank template code: 970436 or 970415)
    // Format: https://img.vietqr.io/image/<BANK_ID>-<ACCOUNT_NO>-compact2.png?amount=<AMOUNT>&addInfo=<MEMO>&accountName=<HOLDER_NAME>
    // We use a mock bank ID and account number for illustration, but it renders a valid VietQR image format!
    const bankId = 'Vietcombank';
    const accountNumber = '1012345678';
    const accountName = 'NEXUSCYBER HUB CO LTD';
    const memo = `NEXUS ${txnRef}`;
    
    let qrCodeUrl = '';
    if (paymentMethod === 'vietqr' || paymentMethod === 'banking') {
      qrCodeUrl = `https://img.vietqr.io/image/${bankId}-${accountNumber}-compact2.png?amount=${product.price}&addInfo=${encodeURIComponent(memo)}&accountName=${encodeURIComponent(accountName)}`;
    } else {
      // Simulate qr for momo or zalopay
      qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=simulate_payment_for_${txnRef}`;
    }

    const order = await Order.create({
      user: req.user._id,
      products: [{ product: product._id, price: product.price }],
      totalAmount: product.price,
      paymentMethod,
      paymentStatus: 'pending',
      transactionRef: txnRef,
      qrCodeUrl
    });

    await auditLogger(req, 'Order Created', `Created order ${txnRef} for product ${product.name}`, 'billing');

    return res.status(201).json({
      orderId: order._id,
      transactionRef: txnRef,
      totalAmount: order.totalAmount,
      paymentMethod,
      qrCodeUrl,
      memo
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

// Simulate webhook/payment confirm (Allows instant testing of the purchase flow)
router.post('/simulate-payment', authenticateJWT, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { transactionRef } = req.body;
    if (!transactionRef) return res.status(400).json({ message: 'Transaction reference is required.' });

    const order = await Order.findOne({ transactionRef });
    if (!order) return res.status(404).json({ message: 'Order not found.' });

    if (order.paymentStatus === 'completed') {
      return res.json({ message: 'Order already completed', order });
    }

    order.paymentStatus = 'completed';
    await order.save();

    // Increment product purchasesCount
    for (const p of order.products) {
      await Product.findByIdAndUpdate(p.product, { $inc: { purchasesCount: 1 } });
    }

    await auditLogger(req, 'Payment Received', `Completed payment for order: ${transactionRef}`, 'billing');

    // Add activity log to user
    const { User } = require('../models/User');
    await User.findByIdAndUpdate(req.user._id, {
      $push: {
        activityLog: {
          action: 'Product Purchased',
          details: `Purchased order ${transactionRef}`,
          ip: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '',
          timestamp: new Date()
        }
      }
    });

    return res.json({ message: 'Payment simulated successfully. Product is unlocked.', order });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

// Get user orders (purchased items)
router.get('/my-orders', authenticateJWT, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const orders = await Order.find({ user: req.user._id, paymentStatus: 'completed' })
      .populate('products.product');

    return res.json(orders);
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

export default router;
