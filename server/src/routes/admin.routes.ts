import { Router, Request, Response } from 'express';
import { User } from '../models/User';
import { Post } from '../models/Post';
import { Product } from '../models/Product';
import { Order } from '../models/Order';
import { AuditLog } from '../models/AuditLog';
import { authenticateJWT, requireRole, AuthenticatedRequest } from '../middlewares/security';

const router = Router();

// Apply auth middleware to all admin endpoints
router.use(authenticateJWT);
router.use(requireRole(['admin', 'super-admin']));

// Get general dashboard statistics
router.get('/stats', async (req: Request, res: Response) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalPosts = await Post.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments({ paymentStatus: 'completed' });
    
    // Revenue sum
    const completedOrders = await Order.find({ paymentStatus: 'completed' });
    const revenue = completedOrders.reduce((sum, order) => sum + order.totalAmount, 0);

    // Latest audit logs
    const latestLogs = await AuditLog.find({})
      .populate('user', 'username email')
      .sort({ createdAt: -1 })
      .limit(10);

    // User registrations by month (mocking/aggregating last 6 months)
    const userGrowth = [
      { month: 'Jan', count: Math.max(5, Math.floor(totalUsers * 0.2)) },
      { month: 'Feb', count: Math.max(12, Math.floor(totalUsers * 0.4)) },
      { month: 'Mar', count: Math.max(25, Math.floor(totalUsers * 0.6)) },
      { month: 'Apr', count: Math.max(45, Math.floor(totalUsers * 0.8)) },
      { month: 'May', count: Math.max(88, totalUsers) }
    ];

    // Revenue growth by month
    const revenueGrowth = [
      { month: 'Jan', amount: Math.floor(revenue * 0.1) },
      { month: 'Feb', amount: Math.floor(revenue * 0.25) },
      { month: 'Mar', amount: Math.floor(revenue * 0.5) },
      { month: 'Apr', amount: Math.floor(revenue * 0.7) },
      { month: 'May', amount: revenue }
    ];

    return res.json({
      summary: {
        totalUsers,
        totalPosts,
        totalProducts,
        totalOrders,
        revenue
      },
      userGrowth,
      revenueGrowth,
      latestLogs
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

// Manage Users - Get list
router.get('/users', async (req: Request, res: Response) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    return res.json(users);
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

// Update User Role
router.put('/users/:id/role', async (req: Request, res: Response) => {
  try {
    const { role } = req.body;
    if (!['user', 'moderator', 'admin', 'super-admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const targetUser = await User.findById(req.params.id);
    if (!targetUser) return res.status(404).json({ message: 'User not found' });

    // Protect super-admin changes
    if (targetUser.role === 'super-admin' && (req as AuthenticatedRequest).user.role !== 'super-admin') {
      return res.status(403).json({ message: 'Only a Super Admin can demote another Super Admin.' });
    }

    targetUser.role = role;
    await targetUser.save();

    return res.json({ message: 'User role updated successfully', user: targetUser });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

// Delete User
router.delete('/users/:id', async (req: Request, res: Response) => {
  try {
    const targetUser = await User.findById(req.params.id);
    if (!targetUser) return res.status(404).json({ message: 'User not found' });

    if (targetUser.role === 'super-admin') {
      return res.status(400).json({ message: 'Cannot delete Super Admin account.' });
    }

    await User.findByIdAndDelete(req.params.id);
    return res.json({ message: 'User deleted successfully' });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

// Get all audit logs
router.get('/logs', async (req: Request, res: Response) => {
  try {
    const logs = await AuditLog.find({})
      .populate('user', 'username email')
      .sort({ createdAt: -1 });
    return res.json(logs);
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

// Get all orders
router.get('/orders', async (req: Request, res: Response) => {
  try {
    const orders = await Order.find({})
      .populate('user', 'username email')
      .populate('products.product')
      .sort({ createdAt: -1 });
    return res.json(orders);
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

export default router;
