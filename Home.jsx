import { useEffect, useState } from "react";
import { Search, ArrowUpRight } from "lucide-react";
import api from "../api";
import PostCard from "../components/PostCard";
export default function Home() {
  const [posts,setPosts]=useState([]), [q,setQ]=useState(""), [loading,setLoading]=useState(true), [error,setError]=useState("");
  useEffect(()=>{let active=true;setLoading(true);api.get("/posts",{params:{q}}).then(r=>{if(active)setPosts(r.data.posts)}).catch(()=>{if(active)setError("Could not load stories. Check that the backend is running.")}).finally(()=>active&&setLoading(false));return()=>{active=false}},[q]);
  return <><section className="hero"><div className="hero-kicker"><span/> A SPACE FOR IDEAS</div><h1>Stories worth<br/><em>sharing.</em></h1><p>Ideas, perspectives, and stories from curious minds.</p><a href="#stories" className="hero-link">Explore stories <ArrowUpRight size={16}/></a><div className="hero-orb orb-one"/><div className="hero-orb orb-two"/></section>
    <main id="stories" className="content"><div className="section-heading"><div><span className="eyebrow">THE JOURNAL</span><h2>Latest stories</h2></div><label className="search"><Search size={17}/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search stories…"/></label></div>
    {loading?<p className="center muted">Loading stories…</p>:error?<p className="notice error">{error}</p>:posts.length?<div className="post-grid">{posts.map(p=><PostCard key={p._id} post={p}/>)}</div>:<div className="empty"><h3>No stories found</h3><p>Try another search, or be the first to publish a story.</p></div>}</main></>;
}
