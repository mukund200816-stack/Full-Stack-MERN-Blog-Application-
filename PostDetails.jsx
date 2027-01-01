import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Trash2, Pencil } from "lucide-react";
import api,{imageUrl} from "../api";
import { useAuth } from "../context/AuthContext";
export default function PostDetails(){
 const {id}=useParams(),{user}=useAuth(),navigate=useNavigate();const [post,setPost]=useState(null),[comment,setComment]=useState(""),[error,setError]=useState("");
 async function load(){try{const {data}=await api.get(`/posts/${id}`);setPost(data.post)}catch{setError("This story could not be found.")}}
 useEffect(()=>{load()},[id]);
 async function remove(){if(!confirm("Delete this story permanently?"))return;try{await api.delete(`/posts/${id}`);navigate("/")}catch(e){setError(e.response?.data?.message||"Delete failed")}}
 async function addComment(e){e.preventDefault();try{const {data}=await api.post(`/posts/${id}/comments`,{body:comment});setPost(data.post);setComment("")}catch(e){setError(e.response?.data?.message||"Could not add comment")}}
 async function deleteComment(cid){try{const {data}=await api.delete(`/posts/${id}/comments/${cid}`);setPost(data.post)}catch(e){setError(e.response?.data?.message||"Could not delete comment")}}
 if(error&&!post)return <p className="center notice error">{error}</p>;if(!post)return <p className="center muted">Loading story…</p>;
 const own=user&&user.id===post.author?._id;
 return <main className="article"><Link className="back-link" to="/">← Back to stories</Link><span className="category">{post.category}</span><h1>{post.title}</h1><div className="article-meta"><span>By <b>{post.author?.username}</b></span><span>·</span><time>{new Date(post.createdAt).toLocaleDateString()}</time>{own&&<span className="article-tools"><Link to={`/edit/${id}`}><Pencil size={15}/> Edit</Link><button onClick={remove}><Trash2 size={15}/> Delete</button></span>}</div>
 {post.image&&<img className="article-cover" src={imageUrl(post.image)} alt="Story cover"/>}<div className="article-content">{post.content.split(/\n+/).map((p,i)=><p key={i}>{p}</p>)}</div>
 <section className="comments"><h2>Conversation <span>{post.comments.length}</span></h2>{user?<form className="comment-form" onSubmit={addComment}><textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="Add to the conversation…" rows="3" maxLength="1000"/><button className="button" disabled={!comment.trim()}>Post comment</button></form>:<p className="muted"><Link to="/login">Log in</Link> to leave a comment.</p>}
 {post.comments.map(c=><div className="comment" key={c._id}><div className="comment-top"><b>{c.author?.username}</b><time>{new Date(c.createdAt).toLocaleDateString()}</time>{user&&(user.id===c.author?._id||own)&&<button onClick={()=>deleteComment(c._id)} aria-label="Delete comment"><Trash2 size={14}/></button>}</div><p>{c.body}</p></div>)}{error&&<p className="notice error">{error}</p>}</section></main>;
}
