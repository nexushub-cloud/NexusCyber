import { Schema, model, Types } from 'mongoose';

const orderSchema = new Schema({
  user: { type: Types.ObjectId, ref: 'User', required: true },
  products: [{
    product: { type: Types.ObjectId, ref: 'Product', required: true },
    price: { type: Number, required: true }
  }],
  totalAmount: { type: Number, required: true },
  paymentMethod: { 
    type: String, 
    enum: ['vietqr', 'momo', 'zalopay', 'banking'], 
    required: true 
  },
  paymentStatus: { 
    type: String, 
    enum: ['pending', 'completed', 'failed'], 
    default: 'pending' 
  },
  transactionRef: { type: String, required: true, unique: true },
  qrCodeUrl: { type: String, default: '' }
}, {
  timestamps: true
});

export const Order = model('Order', orderSchema);
