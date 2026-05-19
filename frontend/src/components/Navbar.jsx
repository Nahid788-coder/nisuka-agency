import { useEffect, useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const { user, logout } = useAuth();
    const nav = useNavigate();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 32);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleLogout = () => {
        logout();
        nav('/');
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-inner">
                <Link to="/" className="logo">
                    <span className="logo-mark">H</span> Helix
                </Link>
                <ul className="nav-links">
                    <li><NavLink to="/" end>Home</NavLink></li>
                    <li><NavLink to="/products">Products</NavLink></li>
                    <li><NavLink to="/projects">Case Studies</NavLink></li>
                    <li><NavLink to="/about">About</NavLink></li>
                    <li><NavLink to="/contact">Contact</NavLink></li>
                    {user && <li><NavLink to="/my-rfqs">My RFQs</NavLink></li>}
                    {user?.role === 'admin' && <li><NavLink to="/admin">Admin</NavLink></li>}
                </ul>
                <div className="nav-cta">
                    {user ? (
                        <button className="btn btn-ghost" onClick={handleLogout}>
                            <i className="fa-solid fa-arrow-right-from-bracket"></i> Sign out
                        </button>
                    ) : (
                        <Link to="/login" className="btn btn-ghost">Sign in</Link>
                    )}
                    <Link to="/rfq" className="btn btn-orange">
                        Request Quote <i className="fa-solid fa-arrow-right btn-arrow-icon"></i>
                    </Link>
                    <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Menu">
                        <i className={`fa-solid fa-${open ? 'xmark' : 'bars'}`}></i>
                    </button>
                </div>
                {open && (
                    <div className="nav-mobile">
                        <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
                        <NavLink to="/products" onClick={() => setOpen(false)}>Products</NavLink>
                        <NavLink to="/projects" onClick={() => setOpen(false)}>Case Studies</NavLink>
                        <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
                        <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
                        <NavLink to="/rfq" onClick={() => setOpen(false)}>Request Quote</NavLink>
                        {user && <NavLink to="/my-rfqs" onClick={() => setOpen(false)}>My RFQs</NavLink>}
                        {user?.role === 'admin' && <NavLink to="/admin" onClick={() => setOpen(false)}>Admin</NavLink>}
                        {!user && <NavLink to="/login" onClick={() => setOpen(false)}>Sign in</NavLink>}
                    </div>
                )}
            </div>
        </nav>
    );
}
