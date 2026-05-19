import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Register() {
    const { register, loading } = useAuth();
    const nav = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '', company: '' });

    const submit = async (e) => {
        e.preventDefault();
        if (form.password.length < 6) return toast.error('Password must be 6+ characters');
        try {
            await register(form);
            toast.success('Welcome to Helix.');
            nav('/');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <section className="auth-page">
            <div className="auth-card">
                <div className="eyebrow">Helix · Create account</div>
                <h1>Open an <span style={{ color: 'var(--orange)' }}>account.</span></h1>
                <p>Track RFQs, save specs, get instant quotes.</p>
                <form className="auth-form" onSubmit={submit}>
                    <label>Full name</label>
                    <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    <label>Work email</label>
                    <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    <label>Company</label>
                    <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                    <label>Password</label>
                    <input type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
                    <button type="submit" className="btn btn-orange" disabled={loading}>
                        {loading ? <><span className="loader"></span> Creating...</> : <>Create account <i className="fa-solid fa-arrow-right btn-arrow-icon"></i></>}
                    </button>
                </form>
                <div className="auth-footer">
                    Already have an account? <Link to="/login">Sign in</Link>
                </div>
            </div>
        </section>
    );
}
