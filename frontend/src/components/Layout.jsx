import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const signOut = async () => { await logout(); navigate('/'); };
  return <div className="app-shell">
    <header className="topbar">
      <Link className="brand" to="/"><span className="brand-mark">🐾</span> PawHome</Link>
      <nav>
        <NavLink to="/pets">Find pets</NavLink>
        {user?.role === 'adopter' && <NavLink to="/my-applications">My applications</NavLink>}
        {user?.role === 'adopter' && <NavLink to="/favourites">Favourites</NavLink>}
        {(user?.role === 'shelter' || user?.role === 'admin') && <NavLink to="/dashboard">Dashboard</NavLink>}
        {user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
      </nav>
      <div className="nav-actions">{user ? <><span className="user-chip">{user.name}</span><button className="button button-light small" onClick={signOut}>Log out</button></> : <><Link className="nav-login" to="/login">Log in</Link><Link className="button small" to="/register">Join PawHome</Link></>}</div>
    </header>
    <main><Outlet /></main>
    <footer>Made with care for pets waiting for a home. <span>© {new Date().getFullYear()} PawHome</span></footer>
  </div>;
}
