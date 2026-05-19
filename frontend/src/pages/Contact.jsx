import { useState } from 'react';
import toast from 'react-hot-toast';
import { useMutation } from '../hooks/useFetch';
import { FadeIn } from '../components/Reveal';

export default function Contact() {
    const { mutate, loading } = useMutation('/contacts');
    const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', subject: '', message: '' });

    const submit = async (e) => {
        e.preventDefault();
        try {
            await mutate(form);
            toast.success('Message sent — we\'ll respond within 1 business day.');
            setForm({ name: '', email: '', phone: '', company: '', subject: '', message: '' });
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to send');
        }
    };

    return (
        <>
            <header className="page-header">
                <div className="eyebrow">Contact</div>
                <h1>Talk to <span className="accent">engineering.</span></h1>
                <p>For technical specs, custom inquiries, or just to ask if we can do it. We respond to every message within one business day.</p>
            </header>

            <section style={{ padding: 'var(--section) 0' }}>
                <div className="container">
                    <div className="contact-grid">
                        <FadeIn>
                            <div className="contact-info">
                                <div className="eyebrow" style={{ marginBottom: 16 }}>Reach us</div>
                                <h2>Three plants.<br /><span className="accent">One inbox.</span></h2>

                                <div style={{ marginTop: 32 }}>
                                    <div className="contact-info-item">
                                        <div className="label">Email — Sales & RFQ</div>
                                        <div className="value">sales@helixindustrial.com</div>
                                    </div>
                                    <div className="contact-info-item">
                                        <div className="label">Email — Engineering</div>
                                        <div className="value">engineering@helixindustrial.com</div>
                                    </div>
                                    <div className="contact-info-item">
                                        <div className="label">Phone — HQ Bhilai</div>
                                        <div className="value">+91 98765 43210</div>
                                    </div>
                                    <div className="contact-info-item">
                                        <div className="label">Phone — Plant Chennai</div>
                                        <div className="value">+91 98765 43211</div>
                                    </div>
                                    <div className="contact-info-item">
                                        <div className="label">HQ Address</div>
                                        <div className="value">Plot 47, Industrial Area Phase II, Bhilai 490001</div>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.2}>
                            <form className="contact-form" onSubmit={submit}>
                                <div className="auth-form">
                                    <div className="eyebrow" style={{ color: 'var(--orange)', marginBottom: 16 }}>Send a message</div>
                                    <h3 style={{ fontSize: 28, color: 'var(--bg)', marginBottom: 24, letterSpacing: '-0.02em' }}>How can we help?</h3>

                                    <label>Full name *</label>
                                    <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />

                                    <label>Work email *</label>
                                    <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />

                                    <label>Phone</label>
                                    <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />

                                    <label>Company</label>
                                    <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />

                                    <label>Subject *</label>
                                    <input type="text" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />

                                    <label>Message *</label>
                                    <textarea required rows="5" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />

                                    <button type="submit" className="btn btn-orange" disabled={loading}>
                                        {loading ? <><span className="loader"></span> Sending...</> : <>Send message <i className="fa-solid fa-paper-plane btn-arrow-icon"></i></>}
                                    </button>
                                </div>
                            </form>
                        </FadeIn>
                    </div>
                </div>
            </section>
        </>
    );
}
