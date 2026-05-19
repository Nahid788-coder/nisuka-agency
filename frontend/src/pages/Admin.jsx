import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { useAuth } from '../context/AuthContext';
import { FadeIn } from '../components/Reveal';

export default function Admin() {
    const { user } = useAuth();
    const [tab, setTab] = useState('overview');

    const { data: stats } = useFetch(user?.role === 'admin' ? '/stats' : null, { skip: user?.role !== 'admin' });
    const { data: rfqsData } = useFetch(user?.role === 'admin' ? '/rfqs' : null, { skip: user?.role !== 'admin' });
    const { data: contactsData } = useFetch(user?.role === 'admin' ? '/contacts' : null, { skip: user?.role !== 'admin' });
    const { data: productsData } = useFetch('/products');
    const { data: projectsData } = useFetch('/projects');
    const rfqs = rfqsData || [];
    const contacts = contactsData || [];
    const products = productsData || [];
    const projects = projectsData || [];

    if (!user) return <Navigate to="/login" replace />;
    if (user.role !== 'admin') return <Navigate to="/" replace />;

    const t = stats?.totals || {};

    return (
        <>
            <header className="page-header">
                <div className="eyebrow">Helix · Admin Console</div>
                <h1>Operations <span className="accent">dashboard.</span></h1>
                <p>RFQ pipeline, products, projects, and customer messages — all in one place.</p>
            </header>

            <section style={{ padding: '40px var(--gutter) var(--section)', maxWidth: 1440, margin: '0 auto' }}>
                <FadeIn>
                    <div className="admin-stats">
                        <div className="admin-stat"><div className="label">Pipeline value</div><div className="value accent">₹{((t.pipelineValue || 0) / 100000).toFixed(1)}L</div><div className="change">Open RFQs</div></div>
                        <div className="admin-stat"><div className="label">Won deals</div><div className="value">₹{((t.wonValue || 0) / 100000).toFixed(1)}L</div></div>
                        <div className="admin-stat"><div className="label">Total RFQs</div><div className="value">{t.rfqs || 0}</div><div className="change">{t.pending || 0} pending</div></div>
                        <div className="admin-stat"><div className="label">Products</div><div className="value">{t.products || 0}</div></div>
                        <div className="admin-stat"><div className="label">Projects</div><div className="value">{t.projects || 0}</div></div>
                        <div className="admin-stat"><div className="label">New messages</div><div className="value">{t.contacts || 0}</div></div>
                    </div>
                </FadeIn>

                <div className="admin-tabs">
                    {['overview', 'rfqs', 'messages', 'products', 'projects'].map((x) => (
                        <button key={x} onClick={() => setTab(x)} className={`admin-tab ${tab === x ? 'active' : ''}`}>{x}</button>
                    ))}
                </div>

                {tab === 'overview' && (
                    <div>
                        <h2 style={{ fontSize: 28, marginBottom: 24, letterSpacing: '-0.02em' }}>Recent RFQs</h2>
                        <table className="data-table">
                            <thead>
                                <tr><th>RFQ #</th><th>Product</th><th>Customer</th><th>Total</th><th>Status</th></tr>
                            </thead>
                            <tbody>
                                {rfqs.slice(0, 8).map((r) => (
                                    <tr key={r._id}>
                                        <td><strong style={{ fontFamily: 'var(--mono)' }}>{r.rfqNumber}</strong></td>
                                        <td>{r.productName}</td>
                                        <td>{r.customerName}<br /><small style={{ color: 'var(--steel)' }}>{r.customerEmail}</small></td>
                                        <td><strong>₹{r.total?.toLocaleString('en-IN')}</strong></td>
                                        <td><span className={`status-pill status-${r.status}`}>{r.status}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {tab === 'rfqs' && (
                    <table className="data-table">
                        <thead>
                            <tr><th>RFQ #</th><th>Product</th><th>Customer</th><th>Phone</th><th>Specs</th><th>Total</th><th>Status</th></tr>
                        </thead>
                        <tbody>
                            {rfqs.map((r) => (
                                <tr key={r._id}>
                                    <td><strong style={{ fontFamily: 'var(--mono)' }}>{r.rfqNumber}</strong></td>
                                    <td>{r.productName}</td>
                                    <td>{r.customerName}<br /><small style={{ color: 'var(--steel)' }}>{r.customerEmail}</small></td>
                                    <td>{r.customerPhone}</td>
                                    <td><small style={{ color: 'var(--steel)' }}>{r.material} · {r.finish} · {r.quantity}</small></td>
                                    <td><strong>₹{r.total?.toLocaleString('en-IN')}</strong></td>
                                    <td><span className={`status-pill status-${r.status}`}>{r.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                {tab === 'messages' && (
                    <table className="data-table">
                        <thead>
                            <tr><th>From</th><th>Subject</th><th>Message</th><th>Date</th><th>Status</th></tr>
                        </thead>
                        <tbody>
                            {contacts.map((c) => (
                                <tr key={c._id}>
                                    <td><strong>{c.name}</strong><br /><small style={{ color: 'var(--steel)' }}>{c.email}</small></td>
                                    <td>{c.subject}</td>
                                    <td><small>{c.message?.slice(0, 80)}...</small></td>
                                    <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                                    <td><span className={`status-pill status-${c.status === 'new' ? 'pending' : 'won'}`}>{c.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                {tab === 'products' && (
                    <div className="product-grid">
                        {products.map((p) => (
                            <div key={p._id} className="product-card">
                                <div className="product-img"><img src={p.coverImage} alt={p.name} /><span className="product-tag">{p.category.replace('-', ' ')}</span></div>
                                <div className="product-body">
                                    <div className="product-cat">{p.priceUnit?.replace('-', ' ')}</div>
                                    <h3>{p.name}</h3>
                                    <p>{p.tagline}</p>
                                    <div className="product-foot">
                                        <div className="product-price">from <strong>₹{p.basePrice}</strong></div>
                                        <span style={{ fontFamily: 'var(--mono)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.15em', color: p.active ? 'var(--green)' : 'var(--steel)' }}>{p.active ? '● live' : '○ draft'}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {tab === 'projects' && (
                    <div className="project-grid">
                        {projects.map((p) => (
                            <div key={p._id} className="project-card">
                                <div className="project-img">
                                    <img src={p.coverImage} alt={p.name} />
                                    <div className="project-img-overlay"><span className="project-sector">{p.sector.replace('-', ' & ')}</span></div>
                                </div>
                                <div className="project-body">
                                    <div className="project-client">{p.client} · {p.year}</div>
                                    <h3>{p.name}</h3>
                                    <p>{p.summary?.slice(0, 100)}...</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </>
    );
}
