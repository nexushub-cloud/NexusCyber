import { Schema, model } from 'mongoose';

const loginHistorySchema = new Schema({
  ip: { type: String, default: '' },
  device: { type: String, default: '' },
  browser: { type: String, default: '' },
  country: { type: String, default: '' },
  city: { type: String, default: '' },
  timestamp: { type: Date, default: Date.now }
});

const userSchema = new Schema({
  username: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['user', 'moderator', 'admin', 'super-admin'], 
    default: 'user' 
  },
  avatar: { type: String, default: '' },
  bio: { type: String, default: '' },
  twoFactorEnabled: { type: Boolean, default: false },
  loginHistory: [loginHistorySchema],
  activityLog: [{
    action: { type: String, required: true },
    details: { type: String, default: '' },
    ip: { type: String, default: '' },
    timestamp: { type: Date, default: Date.now }
  }]
}, {
  timestamps: true
});

export const User = model('User', userSchema);
