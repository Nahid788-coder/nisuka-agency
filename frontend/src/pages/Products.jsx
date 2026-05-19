import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { FadeIn } from '../components/Reveal';

const CATS = [
    { v: 'all', l: 'All' },
    { v: 'structural-steel', l: 'Structural Steel' },
    { v: 'precision-machined', l: 'CNC Precision' },
    { v: 'fasteners', l: 'Fasteners' },
    { v: 'industrial-pipes', l: 'Industrial Pipes' },
    { v: 'sheet-metal', l: 'Sheet Metal' },
    { v: 'custom-fabrication', l: 'Heavy Fabrication' },
];

export default function Products() {
    const [cat, setCat] = useState('all');
    const url = cat === 'all' ? '/products' : `/products?category=${cat}`;
    const { data: productsData, loading } = useFetch(url);
    const products = productsData || [];

    return (
        <>
            <header className="page-header">
                <div className="eyebrow">Catalog · {products.length} products</div>
                <h1>Industrial <span className="accent">catalog.</span></h1>
                <p>Mill-direct steel, precision machined parts, fasteners, pipes, and custom fabrication. Click any product to start a live RFQ.</p>
            </header>

            <section style={{ padding: '40px 0 var(--section)' }}>
                <div className="container">
                    <div className="filter-tabs">
                        {CATS.map((c) => (
                            <button
                                key={c.v}
                                className={`filter-tab ${cat === c.v ? 'active' : ''}`}
                                onClick={() => setCat(c.v)}
                            >
                                {c.l}
                            </button>
                        ))}
                    </div>

                    {loading && <div className="empty-state"><span className="loader"></span> Loading...</div>}

                    {!loading && products.length === 0 && (
                        <div className="empty-state">
                            <h3>No products in this category</h3>
                            <p>Try a different filter or contact us for custom requirements.</p>
                        </div>
                    )}

                    <div className="product-grid">
                        {products.map((p, i) => (
                            <FadeIn key={p._id} delay={Math.min(i * 0.05, 0.3)}>
                                <Link to={`/products/${p.slug}`} className="product-card">
                                    <div className="product-img">
                                        <img
                                            src={p.coverImage}
                                            alt={p.name}
                                            onError={(e) => { e.currentTarget.src = `https://picsum.photos/seed/${p.slug}/800/600`; }}
                                        />
                                        <span className="product-tag">{p.category.replace('-', ' ')}</span>
                                    </div>
                                    <div className="product-body">
                                        <div className="product-cat">{p.priceUnit?.replace('-', ' ')}</div>
                                        <h3>{p.name}</h3>
                                        <p>{p.tagline}</p>
                                        <div className="product-foot">
                                            <div className="product-price">from <strong>₹{p.basePrice}</strong></div>
                                            <div className="product-arrow">
                                                <i className="fa-solid fa-arrow-right"></i>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
