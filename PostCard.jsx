import { Link } from "react-router-dom";
import { imageUrl } from "../api";
export default function PostCard({ post }) {
  const excerpt = post.content?.replace(/\s+/g, " ").slice(0, 145);
  return <article className="post-card">
    <Link to={`/post/${post._id}`} className="post-image">{post.image ? <img src={imageUrl(post.image)} alt="" /> : <div className="image-placeholder">INKLINE</div>}</Link>
    <div className="post-card-body"><span className="category">{post.category || "General"}</span><h2><Link to={`/post/${post._id}`}>{post.title}</Link></h2><p>{excerpt}{post.content?.length > 145 ? "…" : ""}</p>
    <div className="post-meta"><span className="avatar avatar-small">{post.author?.username?.[0]?.toUpperCase() || "U"}</span><span>{post.author?.username || "Unknown author"}</span><span>·</span><time>{new Date(post.createdAt).toLocaleDateString()}</time></div></div>
  </article>;
}
