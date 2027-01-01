import { Routes,Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Write from "./pages/Write";
import PostDetails from "./pages/PostDetails";
import MyPosts from "./pages/MyPosts";
function Footer(){return <footer className="footer"><span className="brand">inkline<span className="dot">.</span></span><span>Ideas deserve a place to live.</span><span>© {new Date().getFullYear()} Inkline</span></footer>}
export default function App(){return <><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/login" element={<Auth mode="login"/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route path="/post/:id" element={<PostDetails/>}/><Route path="/write" element={<ProtectedRoute><Write/></ProtectedRoute>}/><Route path="/edit/:id" element={<ProtectedRoute><Write/></ProtectedRoute>}/><Route path="/my-posts" element={<ProtectedRoute><MyPosts/></ProtectedRoute>}/><Route path="*" element={<main className="center"><h1>404</h1><a href="/">Go home</a></main>}/></Routes><Footer/></>}
