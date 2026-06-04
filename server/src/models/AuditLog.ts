import { Schema, model, Types } from 'mongoose';

const auditLogSchema = new Schema({
  user: { type: Types.ObjectId, ref: 'User', default: null },
  action: { type: String, required: true },
  details: { type: String, default: '' },
  category: { type: String, default: 'system' }, // system, security, tool, billing
  ipAddress: { type: String, default: '' },
  userAgent: { type: String, default: '' },
  status: { type: String, enum: ['success', 'failure'], default: 'success' }
}, {
  timestamps: { createdAt: true, updatedAt: false }
});

export const AuditLog = model('AuditLog', auditLogSchema);
