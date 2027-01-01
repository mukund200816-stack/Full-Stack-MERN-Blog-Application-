import mongoose from "mongoose";
const commentSchema = new mongoose.Schema({
  body: { type: String, required: true, trim: true, maxlength: 1000 },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  createdAt: { type: Date, default: Date.now }
});
const postSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 140 },
  content: { type: String, required: true, trim: true, maxlength: 30000 },
  category: { type: String, default: "General", trim: true, maxlength: 40 },
  image: { type: String, default: "" },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  comments: [commentSchema]
}, { timestamps: true });
export default mongoose.model("Post", postSchema);
