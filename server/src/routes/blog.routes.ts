import { Router, Request, Response } from 'express';
import { Post } from '../models/Post';
import { authenticateJWT, requireRole, AuthenticatedRequest } from '../middlewares/security';

const router = Router();

// Get all posts (with search and category filter)
router.get('/', async (req: Request, res: Response) => {
  try {
    const { search, category } = req.query;
    const filter: any = {};

    if (category) {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { summary: { $regex: search, $options: 'i' } }
      ];
    }

    const posts = await Post.find(filter)
      .populate('author', 'username avatar')
      .sort({ createdAt: -1 });

    return res.json(posts);
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

// Seed demo posts (called by initialization or admin if empty)
router.post('/seed', async (req: Request, res: Response) => {
  try {
    const count = await Post.countDocuments();
    if (count > 0) return res.json({ message: 'Blog already has posts' });

    // Try to find a user to assign as author
    const { User } = require('../models/User');
    const admin = await User.findOne({ role: { $in: ['admin', 'super-admin', 'user'] } });
    if (!admin) return res.status(400).json({ message: 'Create at least one user first' });

    const demoPosts = [
      {
        title: 'Cybersecurity Threat Landscape 2026: AI & Automated Exploitation',
        slug: 'cybersecurity-threat-landscape-2026',
        summary: 'Explore the newest offensive and defensive paradigms in cybersecurity, detailing how automated LLM agents scan codebases and patch vulnerabilities.',
        content: `### Giới thiệu tổng quan
Trong năm 2026, chúng ta đang thấy sự trỗi dậy mạnh mẽ của AI trong cả mặt tấn công và phòng thủ mạng. Các tác vụ dò quét lỗ hổng thủ công đang được thay thế bằng các Agent thông minh có khả năng phân tích mã nguồn thời gian thực.

### Tấn công tự động bằng AI (Offensive AI)
Các hacker hiện đại không còn viết mã khai thác (exploit code) một cách thủ công. Họ sử dụng các mô hình ngôn ngữ lớn chuyên biệt để:
1. Phát hiện các lỗi tràn bộ đệm (Buffer Overflow) trong mã C/C++.
2. Tự động sinh mã payload SQL Injection tinh vi qua mặt WAF.
3. Tạo dựng các chiến dịch Phishing cá nhân hóa quy mô cực kỳ lớn.

### Cách phòng thủ (Defensive Security)
Để đối phó, các kỹ sư bảo mật cũng triển khai các "Agent Phòng Thủ" liên tục tuần tra ứng dụng và vá các lỗi logic (Zero-day code repair). Các biện pháp cốt lõi bao gồm:
- **Zero Trust Architecture**: Xác thực liên tục ở mọi layer.
- **Static Analysis with AI Context**: Phân tích tĩnh có hiểu biết ngữ cảnh sâu của mã.
- **Active Traffic Sanitization**: Tự động chặn và cô lập IP đáng ngờ.`,
        category: 'Cyber Security',
        tags: ['AI', 'Security', 'Offensive', '2026'],
        author: admin._id,
        coverImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=60',
        views: 120
      },
      {
        title: 'Building Premium Neon Glassmorphism UIs with TailwindCSS and Framer Motion',
        slug: 'building-premium-neon-glassmorphism-uis',
        summary: 'Learn how to configure CSS shadows, backdrops, and transitions to create a futuristic Web Interface matching the cyberpunk theme.',
        content: `### The Cyberpunk Aesthetic
Vẻ đẹp của thiết kế Cyberpunk nằm ở sự tương phản mạnh mẽ giữa nền tối sâu thẳm (Ultra Dark Backgrounds) và các luồng sáng Neon rực rỡ (Cyan, Magenta, Lime Green).

### Cấu hình Tailwind CSS
Để tạo hiệu ứng Neon Glow bằng Tailwind, bạn có thể bổ sung các shadow tùy biến trong file \`tailwind.config.js\`:

\`\`\`typescript
theme: {
  extend: {
    boxShadow: {
      'neon-green': '0 0 5px rgba(52, 211, 153, 0.5), 0 0 20px rgba(52, 211, 153, 0.2)',
      'neon-cyan': '0 0 5px rgba(34, 211, 238, 0.5), 0 0 20px rgba(34, 211, 238, 0.2)',
    }
  }
}
\`\`\`

### Kết hợp Glassmorphism
Hiệu ứng kính mờ (Glassmorphism) giúp giao diện trông sang trọng hơn:
1. Sử dụng \`bg-opacity-10\` kết hợp nền mờ \`backdrop-blur-md\`.
2. Tạo đường viền mảnh phát sáng: \`border border-white/10\`.
3. Hover chuyển động mịn màng với Framer Motion.`,
        category: 'Developer',
        tags: ['UI/UX', 'TailwindCSS', 'Next.js', 'React'],
        author: admin._id,
        coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=60',
        views: 85
      }
    ];

    await Post.insertMany(demoPosts);
    return res.json({ message: 'Database seeded with blog posts successfully.' });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

// Get single post by slug
router.get('/:slug', async (req: Request, res: Response) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug })
      .populate('author', 'username avatar')
      .populate('comments.user', 'username avatar');

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    post.views += 1;
    await post.save();

    return res.json(post);
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

// Like/Unlike post
router.post('/:id/like', authenticateJWT, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const userId = req.user._id;
    const isLiked = post.likes.includes(userId);

    if (isLiked) {
      post.likes = post.likes.filter(id => id.toString() !== userId.toString());
    } else {
      post.likes.push(userId);
    }

    await post.save();
    return res.json({ likesCount: post.likes.length, isLiked: !isLiked });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

// Comment on post
router.post('/:id/comment', authenticateJWT, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { content } = req.body;
    if (!content) return res.status(400).json({ message: 'Comment content required' });

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    post.comments.push({
      user: req.user._id,
      content,
      createdAt: new Date()
    });

    await post.save();
    
    // Populating comments to return the updated comments list nicely
    const updatedPost = await Post.findById(req.params.id)
      .populate('comments.user', 'username avatar');

    return res.json({ comments: updatedPost?.comments || [] });
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

// Create Post (Admin/Moderator only)
router.post('/', authenticateJWT, requireRole(['admin', 'super-admin', 'moderator']), async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { title, summary, content, category, tags, coverImage } = req.body;
    if (!title || !content || !category) {
      return res.status(400).json({ message: 'Title, content, and category are required.' });
    }

    const slug = title.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    const post = await Post.create({
      title,
      slug,
      summary: summary || title.substring(0, 100),
      content,
      category,
      tags: tags || [],
      coverImage: coverImage || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60',
      author: req.user._id
    });

    return res.status(201).json(post);
  } catch (error: any) {
    return res.status(500).json({ message: error.message });
  }
});

export default router;
