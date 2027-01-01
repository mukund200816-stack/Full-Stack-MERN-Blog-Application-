import { useEffect,useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api";
import PostCard from "../components/PostCard";
export default function MyPosts(){const {user}=useAuth();const [posts,setPosts]=useState([]),[loading,setLoading]=useState(true);
useEffect(()=>{api.get("/posts",{params:{author:user.id}}).then(r=>setPosts(r.data.posts)).finally(()=>setLoading(false))},[user.id]);
return <main className="content my-posts"><span className="eyebrow">YOUR CORNER</span><h1>Your stories</h1><p className="muted">Everything you've shared with the world.</p>{loading?<p className="muted">Loading…</p>:posts.length?<div className="post-grid">{posts.map(p=><PostCard key={p._id} post={p}/>)}</div>:<div className="empty"><h3>Your page is waiting for its first story.</h3><p>Write something and it will appear here.</p></div>}</main>}
