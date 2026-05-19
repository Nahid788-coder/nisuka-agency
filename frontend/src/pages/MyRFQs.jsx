import { Link, Navigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { useAuth } from '../context/AuthContext';
import { FadeIn } from '../components/Reveal';

export default function MyRFQs() {
    const { user } = useAuth();
    const { data: rfqsData, loading } = useFetch(user ? '/rfqs/my' : null, { skip: !user });
    const rfqs = rfqsData || [];

    if (!user) return <Navigate to="/login" replace />;

    return (
        <>
            <header className="page-header">
                <div className="eyebrow">{user.name} · {rfqs.length} RFQs</div>
                <h1>Your <span className="accent">requests.</span></h1>
                <p>Quotes you've submitted and their current status.</p>
            </header>

            <section style={{ padding: '40px var(--gutter) var(--section)', maxWidth: 1440, margin: '0 auto' }}>
                {loading && <div className="empty-state"><span className="loader"></span> Loading...</div>}

                {!loading && rfqs.length === 0 && (
                    <div className="empty-state">
                        <h3>No RFQs yet</h3>
                        <p style={{ marginBottom: 24 }}>Build your first quote — takes 60 seconds.</p>
                        <Link to="/rfq" className="btn btn-orange">Start an RFQ <i className="fa-solid fa-arrow-right btn-arrow-icon"></i></Link>
                    </div>
                )}

                {rfqs.length > 0 && (
                    <FadeIn>
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>RFQ #</th>
                                    <th>Product</th>
                                    <th>Material</th>
                                    <th>Qty</th>
                                    <th>Total</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rfqs.map((r) => (
                                    <tr key={r._id}>
                                        <td><strong style={{ fontFamily: 'var(--mono)' }}>{r.rfqNumber}</strong></td>
                                        <td>{r.productName}</td>
                                        <td>{r.material}</td>
                                        <td>{r.quantity}</td>
                                        <td><strong>₹{r.total?.toLocaleString('en-IN')}</strong></td>
                                        <td><span className={`status-pill status-${r.status}`}>{r.status}</span></td>
                                        <td>{new Date(r.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </FadeIn>
                )}
            </section>
        </>
    );
}
