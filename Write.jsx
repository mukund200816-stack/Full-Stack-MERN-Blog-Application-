import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";
export default function Write() {
  const {id}=useParams(), editing=Boolean(id), navigate=useNavigate();
  const [form,setForm]=useState({title:"",content:"",category:"General"}),[image,setImage]=useState(null),[error,setError]=useState(""),[busy,setBusy]=useState(false);
  useEffect(()=>{if(editing)api.get(`/posts/${id}`).then(({data})=>setForm({title:data.post.title,content:data.post.content,category:data.post.category||"General"})).catch(()=>setError("Could not load this post."))},[id,editing]);
  function change(e){setForm({...form,[e.target.name]:e.target.value})}
  async function submit(e){e.preventDefault();setBusy(true);setError("");try{const body=new FormData();Object.entries(form).forEach(([k,v])=>body.append(k,v));if(image)body.append("image",image);const {data}=editing?await api.put(`/posts/${id}`,body):await api.post("/posts",body);navigate(`/post/${data.post._id}`)}catch(err){setError(err.response?.data?.message||"Unable to save post")}finally{setBusy(false)}}
  return <main className="form-page"><span className="eyebrow">{editing?"YOUR STORY":"NEW STORY"}</span><h1>{editing?"Edit your story":"Put your thoughts into words."}</h1><p className="muted">A good story can start with a single sentence.</p>
    <form className="editor" onSubmit={submit}><label>Title<input name="title" value={form.title} onChange={change} required maxLength="140" placeholder="Give your story a title"/></label><label>Category<input name="category" value={form.category} onChange={change} maxLength="40" placeholder="Technology, Life, Ideas…"/></label><label>Cover image<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={e=>setImage(e.target.files?.[0]||null)}/><small>Optional · JPG, PNG, WEBP or GIF · up to 5 MB</small></label><label>Your story<textarea name="content" value={form.content} onChange={change} required rows="14" maxLength="30000" placeholder="Start writing…"/></label>{error&&<p className="notice error">{error}</p>}<div className="editor-actions"><button type="button" className="button button-ghost" onClick={()=>navigate(-1)}>Cancel</button><button className="button" disabled={busy}>{busy?"Saving…":editing?"Save changes":"Publish story"}</button></div></form></main>;
}
