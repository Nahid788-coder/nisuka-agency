import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const { login, loading } = useAuth();
    const nav = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });

    const submit = async (e) => {
        e.preventDefault();
        try {
            const u = await login(form.email, form.password);
            toast.success(`Welcome, ${u.name}.`);
            nav(u.role === 'admin' ? '/admin' : '/');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <section className="auth-page">
            <div className="auth-card">
                <div className="eyebrow">Helix · Sign in</div>
                <h1>Welcome <span style={{ color: 'var(--orange)' }}>back.</span></h1>
                <p>Sign in to track RFQs and orders.</p>
                <form className="auth-form" onSubmit={submit}>
                    <label>Email</label>
                    <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    <label>Password</label>
                    <input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
                    <button type="submit" className="btn btn-orange" disabled={loading}>
                        {loading ? <><span className="loader"></span> Signing in...</> : <>Sign in <i className="fa-solid fa-arrow-right btn-arrow-icon"></i></>}
                    </button>
                </form>
                <div className="auth-footer">
                    No account? <Link to="/register">Create one</Link>
                </div>
                <div className="auth-footer" style={{ marginTop: 16, fontSize: 11, fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--steel)' }}>
                    Admin: admin@helixindustrial.com / admin123
                </div>
            </div>
        </section>
    );
}
