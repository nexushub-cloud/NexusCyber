import { Schema, model } from 'mongoose';

const productSchema = new Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { 
    type: String, 
    enum: ['source-code', 'premium-membership', 'digital-product', 'downloadable'], 
    required: true 
  },
  coverImage: { type: String, default: '' },
  downloadUrl: { type: String, required: true },
  demoUrl: { type: String, default: '' },
  purchasesCount: { type: Number, default: 0 }
}, {
  timestamps: true
});

export const Product = model('Product', productSchema);
