import { Router, Response } from 'express';
import { User } from '../models/User';
import { authenticateJWT, auditLogger, AuthenticatedRequest } from '../middlewares/security';

const router = Router();

// Update Profile
router.put('/profile', authenticateJWT, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { bio, avatar } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (bio !== undefined) user.bio = bio;
    if (avatar !== undefined) user.avatar = avatar;

    user.activityLog.push({
      action: 'Profile Updated',
      details: 'Updated bio or avatar settings',
      ip: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '',
      timestamp: new Date()
    });

    await user.save();
    await auditLogger(req, 'Profile Update', 'User updated profile details', 'system');

    return res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        bio: user.bio,
        activityLog: user.activityLog,
        loginHistory: user.loginHistory
      }
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

// Change Password
router.put('/change-password', authenticateJWT, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Please fill in all fields' });
    }

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // We do compare passwords
    const bcrypt = require('bcryptjs');
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Current password is incorrect' });
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);

    user.activityLog.push({
      action: 'Password Changed',
      details: 'Updated password credentials',
      ip: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '',
      timestamp: new Date()
    });

    await user.save();
    await auditLogger(req, 'Password Changed', 'User changed security password', 'security');

    return res.json({ message: 'Password changed successfully' });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

// Get User activity details
router.get('/logs', authenticateJWT, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const user = await User.findById(req.user._id).select('loginHistory activityLog');
    if (!user) return res.status(404).json({ message: 'User not found' });

    return res.json({
      loginHistory: user.loginHistory,
      activityLog: user.activityLog
    });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

// File upload simulator (Logs files upload history for tools)
router.post('/upload-log', authenticateJWT, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { fileName, fileSize, fileType } = req.body;
    if (!fileName) return res.status(400).json({ message: 'Filename required' });

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.activityLog.push({
      action: 'File Uploaded',
      details: `Uploaded file ${fileName} (${fileSize} bytes) type: ${fileType}`,
      ip: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '',
      timestamp: new Date()
    });

    await user.save();
    await auditLogger(req, 'File Upload', `Uploaded tool file: ${fileName}`, 'tool');

    return res.json({ message: 'File upload logged', activityLog: user.activityLog });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

export default router;
