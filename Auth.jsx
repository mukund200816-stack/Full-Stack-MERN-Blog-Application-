import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function Auth({ mode }) {
  const isRegister=mode==="register", {login,register}=useAuth(), navigate=useNavigate();
  const [form,setForm]=useState({username:"",email:"",password:""}),[error,setError]=useState(""),[busy,setBusy]=useState(false);
  const change=e=>setForm({...form,[e.target.name]:e.target.value});
  async function submit(e){e.preventDefault();setError("");setBusy(true);try{if(isRegister)await register(form.username,form.email,form.password);else await login(form.email,form.password);navigate("/")}catch(err){setError(err.response?.data?.message||"Something went wrong")}finally{setBusy(false)}}
  return <main className="auth-wrap"><div className="auth-card"><span className="eyebrow">{isRegister?"JOIN THE COMMUNITY":"WELCOME BACK"}</span><h1>{isRegister?"Create your account":"Log in"}</h1><p className="muted">{isRegister?"Start sharing what matters to you.":"Pick up where your ideas left off."}</p>
    <form onSubmit={submit}>{isRegister&&<label>Your name<input name="username" value={form.username} onChange={change} required minLength="2" maxLength="30" placeholder="Alex Morgan"/></label>}<label>Email address<input name="email" type="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label><label>Password<input name="password" type="password" value={form.password} onChange={change} required minLength="8" placeholder="At least 8 characters"/></label>
    {error&&<p className="notice error">{error}</p>}<button className="button full" disabled={busy}>{busy?"Please wait…":isRegister?"Create account":"Log in"}</button></form><p className="auth-switch">{isRegister?"Already have an account?":"New to Inkline?"} <Link to={isRegister?"/login":"/register"}>{isRegister?"Log in":"Create an account"}</Link></p></div></main>;
}
