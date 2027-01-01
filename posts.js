import { Router } from "express";
import mongoose from "mongoose";
import Post from "../models/Post.js";
import { protect } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
const router = Router();
const populate = query => query.populate("author", "username").populate("comments.author", "username");

router.get("/", async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.q) filter.$or = [
      { title: { $regex: req.query.q, $options: "i" } },
      { content: { $regex: req.query.q, $options: "i" } },
      { category: { $regex: req.query.q, $options: "i" } }
    ];
    if (req.query.author) filter.author = req.query.author;
    const posts = await populate(Post.find(filter).sort({ createdAt: -1 })).limit(100);
    res.json({ posts });
  } catch (err) { next(err); }
});
router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid post id" });
    const post = await populate(Post.findById(req.params.id));
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json({ post });
  } catch (err) { next(err); }
});
router.post("/", protect, upload.single("image"), async (req, res, next) => {
  try {
    const { title, content, category } = req.body;
    if (!title?.trim() || !content?.trim()) return res.status(400).json({ message: "Title and content are required" });
    const post = await Post.create({
      title, content, category: category || "General",
      image: req.file ? `/uploads/${req.file.filename}` : "",
      author: req.userId
    });
    res.status(201).json({ post: await populate(Post.findById(post._id)) });
  } catch (err) { next(err); }
});
router.put("/:id", protect, upload.single("image"), async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    if (String(post.author) !== req.userId) return res.status(403).json({ message: "You can edit only your own posts" });
    const { title, content, category } = req.body;
    if (title !== undefined) post.title = title.trim();
    if (content !== undefined) post.content = content.trim();
    if (category !== undefined) post.category = category.trim();
    if (req.file) post.image = `/uploads/${req.file.filename}`;
    await post.save();
    res.json({ post: await populate(Post.findById(post._id)) });
  } catch (err) { next(err); }
});
router.delete("/:id", protect, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    if (String(post.author) !== req.userId) return res.status(403).json({ message: "You can delete only your own posts" });
    await post.deleteOne();
    res.json({ message: "Post deleted" });
  } catch (err) { next(err); }
});
router.post("/:id/comments", protect, async (req, res, next) => {
  try {
    const body = req.body.body?.trim();
    if (!body) return res.status(400).json({ message: "Comment cannot be empty" });
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    post.comments.push({ body, author: req.userId });
    await post.save();
    res.status(201).json({ post: await populate(Post.findById(post._id)) });
  } catch (err) { next(err); }
});
router.delete("/:id/comments/:commentId", protect, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    const comment = post.comments.id(req.params.commentId);
    if (!comment) return res.status(404).json({ message: "Comment not found" });
    if (String(comment.author) !== req.userId && String(post.author) !== req.userId)
      return res.status(403).json({ message: "Not allowed to delete this comment" });
    comment.deleteOne();
    await post.save();
    res.json({ post: await populate(Post.findById(post._id)) });
  } catch (err) { next(err); }
});
export default router;
