import { Schema, model, Types } from 'mongoose';

const commentSchema = new Schema({
  user: { type: Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const postSchema = new Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  summary: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, required: true },
  tags: [{ type: String }],
  author: { type: Types.ObjectId, ref: 'User', required: true },
  coverImage: { type: String, default: '' },
  likes: [{ type: Types.ObjectId, ref: 'User' }],
  comments: [commentSchema],
  views: { type: Number, default: 0 }
}, {
  timestamps: true
});

export const Post = model('Post', postSchema);
