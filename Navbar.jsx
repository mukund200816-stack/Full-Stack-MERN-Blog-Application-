import { Link, NavLink, useNavigate } from "react-router-dom";
import { BookOpen, PenLine, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
export default function Navbar() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  return <header className="nav"><Link className="brand" to="/"><span className="brand-icon"><BookOpen size={19}/></span> inkline<span className="dot">.</span></Link>
    <nav><NavLink to="/">Discover</NavLink>{user && <NavLink to="/my-posts">My stories</NavLink>}</nav>
    <div className="nav-actions">{user ? <><Link className="button button-small" to="/write"><PenLine size={15}/> Write</Link><button className="icon-button" title="Log out" onClick={() => {logout();navigate("/");}}><LogOut size={17}/></button><span className="avatar">{user.username?.[0]?.toUpperCase()}</span></> : <><Link className="nav-login" to="/login">Log in</Link><Link className="button button-small" to="/register">Get started</Link></>}</div>
  </header>;
}
