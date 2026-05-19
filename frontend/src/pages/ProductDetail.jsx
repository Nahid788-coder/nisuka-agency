import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFetch } from '../hooks/useFetch';
import { FadeIn } from '../components/Reveal';

export default function ProductDetail() {
    const { slug } = useParams();
    const { data: product, loading, error } = useFetch(`/products/${slug}`);

    useEffect(() => { window.scrollTo(0, 0); }, [slug]);

    if (loading) return <div className="page-header"><span className="loader"></span> Loading...</div>;
    if (error || !product) return (
        <div className="page-header">
            <h1>Product not found</h1>
            <Link to="/products" className="btn btn-outline" style={{ marginTop: 24 }}>← Catalog</Link>
        </div>
    );

    return (
        <section className="product-detail-hero">
            <div className="product-detail-grid">
                <motion.div
                    className="product-detail-img"
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <img
                        src={product.coverImage}
                        alt={product.name}
                        onError={(e) => { e.currentTarget.src = `https://picsum.photos/seed/${product.slug}/800/1000`; }}
                    />
                </motion.div>

                <div className="product-detail-content">
                    <FadeIn>
                        <div className="eyebrow">{product.category.replace('-', ' ')}</div>
                        <h1>{product.name}</h1>
                        <p style={{ fontSize: 19, color: 'var(--steel)', marginTop: 16, lineHeight: 1.6 }}>{product.tagline}</p>

                        <div style={{ marginTop: 32, marginBottom: 24, display: 'flex', alignItems: 'baseline', gap: 12 }}>
                            <div style={{ fontFamily: 'var(--serif)', fontSize: 56, fontWeight: 700, color: 'var(--orange)', letterSpacing: '-0.02em', lineHeight: 1 }}>
                                ₹{product.basePrice}
                            </div>
                            <div style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--steel)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                                {product.priceUnit?.replace('-', ' ')} · base price
                            </div>
                        </div>

                        <Link to={`/rfq/${product._id}`} className="btn btn-orange">
                            Calculate live quote <i className="fa-solid fa-arrow-right btn-arrow-icon"></i>
                        </Link>

                        {product.specs?.length > 0 && (
                            <>
                                <h3 style={{ fontSize: 18, marginTop: 40, marginBottom: 12, fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--steel)', fontWeight: 600 }}>Technical specs</h3>
                                <div className="spec-grid">
                                    {product.specs.map((s, i) => (
                                        <div key={i}>
                                            <div className="spec-key">{s.key}</div>
                                            <div className="spec-value">{s.value}</div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        {product.certifications?.length > 0 && (
                            <>
                                <h3 style={{ fontSize: 18, marginTop: 24, marginBottom: 12, fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--steel)', fontWeight: 600 }}>Certifications</h3>
                                <div className="cert-list">
                                    {product.certifications.map((c, i) => <span key={i} className="cert-pill">{c}</span>)}
                                </div>
                            </>
                        )}

                        {product.applications?.length > 0 && (
                            <>
                                <h3 style={{ fontSize: 18, marginTop: 24, marginBottom: 12, fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--steel)', fontWeight: 600 }}>Applications</h3>
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    {product.applications.map((a, i) => (
                                        <li key={i} style={{ padding: '6px 0', fontFamily: 'var(--sans)', fontSize: 15, color: 'var(--ink)' }}>
                                            <i className="fa-solid fa-arrow-right" style={{ color: 'var(--orange)', marginRight: 12, fontSize: 12 }}></i>
                                            {a}
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </FadeIn>
                </div>
            </div>

            <FadeIn>
                <div style={{ marginTop: 80, padding: 40, background: 'var(--paper)', border: '2px solid var(--ink)' }}>
                    <h2 style={{ fontSize: 32, marginBottom: 16, letterSpacing: '-0.02em' }}>About this product</h2>
                    {product.description?.split('\n\n').map((p, i) => (
                        <p key={i} style={{ fontSize: 17, lineHeight: 1.7, color: 'var(--ink-soft)', marginBottom: 16 }}>{p}</p>
                    ))}
                </div>
            </FadeIn>
        </section>
    );
}
