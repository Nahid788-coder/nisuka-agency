import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFetch } from '../hooks/useFetch';
import { FadeIn, SlideIn, ScaleIn, StaggerWords } from '../components/Reveal';

const SECTORS = [
    { icon: 'fa-oil-well', name: 'Oil & Gas' },
    { icon: 'fa-road-bridge', name: 'Infrastructure' },
    { icon: 'fa-jet-fighter', name: 'Aerospace' },
    { icon: 'fa-car', name: 'Automotive' },
    { icon: 'fa-bolt', name: 'Energy' },
    { icon: 'fa-anchor', name: 'Marine' },
    { icon: 'fa-helmet-safety', name: 'Construction' },
];

const PROCESS = [
    { n: '01', t: 'Inquiry', d: 'Submit specs via RFQ calculator. Get instant estimate.' },
    { n: '02', t: 'Engineering', d: 'Drawings reviewed by our design team. DFM feedback within 48h.' },
    { n: '03', t: 'Production', d: 'Mill-direct rolling, machining, fabrication — fully traceable.' },
    { n: '04', t: 'Inspection', d: 'CMM, radiography, salt-spray. Third-party certified.' },
    { n: '05', t: 'Delivery', d: 'On-time, packed, with full documentation. PAN-India.' },
];

export default function Home() {
    const { data: productsData } = useFetch('/products?featured=true');
    const { data: projectsData } = useFetch('/projects?featured=true');
    const products = productsData || [];
    const projects = projectsData || [];

    return (
        <>
            {/* Hero */}
            <section className="hero">
                <div className="container">
                    <div className="hero-meta">
                        <span className="hero-meta-pulse">Mill operating · 24×7</span>
                        <span>Bhilai · Chennai · Pune</span>
                        <span>ISO 9001 · AS9100D · ASME U-Stamp</span>
                    </div>
                    <div className="hero-grid">
                        <div>
                            <motion.div
                                className="eyebrow"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                Helix Industrial · Est. 2018
                            </motion.div>

                            <h1 className="hero-headline">
                                <StaggerWords text="Engineered" />{' '}
                                <span className="accent">steel</span>{' '}
                                <StaggerWords text="for the" delay={0.4} />{' '}
                                <span className="underline">infrastructure</span>{' '}
                                <StaggerWords text="of tomorrow." delay={0.8} />
                            </h1>

                            <motion.p
                                className="hero-sub"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.8, delay: 1 }}
                            >
                                From hot-rolled I-beams to ±0.005mm aerospace parts — six in-house plants, ISO-traceable supply, and a quote in 60 seconds.
                            </motion.p>

                            <motion.div
                                className="hero-cta"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 1.2 }}
                            >
                                <Link to="/rfq" className="btn btn-orange">
                                    Get instant quote <i className="fa-solid fa-arrow-right btn-arrow-icon"></i>
                                </Link>
                                <Link to="/products" className="btn btn-outline">Browse catalog</Link>
                            </motion.div>

                            <FadeIn delay={1.4}>
                                <div className="hero-stats">
                                    <div>
                                        <div className="stat-num">2.4M<span className="plus">+</span></div>
                                        <div className="stat-label">Tonnes shipped</div>
                                    </div>
                                    <div>
                                        <div className="stat-num">340<span className="plus">+</span></div>
                                        <div className="stat-label">Active clients</div>
                                    </div>
                                    <div>
                                        <div className="stat-num">99.4%</div>
                                        <div className="stat-label">On-time delivery</div>
                                    </div>
                                    <div>
                                        <div className="stat-num">6</div>
                                        <div className="stat-label">In-house plants</div>
                                    </div>
                                </div>
                            </FadeIn>
                        </div>

                        <ScaleIn delay={0.4}>
                            <div className="hero-visual">
                                <img
                                    src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1200&q=80&auto=format&fit=crop"
                                    alt="Helix manufacturing floor"
                                    onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=1200&q=80&auto=format&fit=crop'; }}
                                />
                                <span className="hero-visual-tag">LIVE · Plant 02</span>
                                <div className="hero-visual-bottom">
                                    <span>Hot rolling line · <strong>Active</strong></span>
                                    <span>1,247 t today</span>
                                </div>
                            </div>
                        </ScaleIn>
                    </div>
                </div>
            </section>

            {/* Marquee */}
            <div className="marquee">
                <div className="marquee-track">
                    {Array.from({ length: 2 }).map((_, i) => (
                        <span key={i}>Mill-direct · ISO 9001 · AS9100D · ASME U-Stamp · IBR · NADCAP · 24/7 production · Engineered for infrastructure</span>
                    ))}
                </div>
            </div>

            {/* Capabilities Strip */}
            <section className="cap-strip">
                <div className="container">
                    <FadeIn>
                        <div className="section-head">
                            <h2>What we <span className="accent">build.</span></h2>
                            <div className="section-head-text">
                                <p>Six product lines, one supply chain. From mill rolling to NADCAP-certified machining — fully integrated, fully traceable.</p>
                            </div>
                        </div>
                    </FadeIn>

                    <div className="cap-grid">
                        {[
                            { n: '01 / Steel', t: 'Structural Steel', d: 'IS 2062 hot-rolled beams, channels, plates. Custom lengths to 24m.' },
                            { n: '02 / Precision', t: 'CNC Machining', d: 'Five-axis, ±0.005mm, AS9100D and NADCAP cell for aerospace.' },
                            { n: '03 / Hardware', t: 'Fasteners', d: 'Grade 8.8/10.9/12.9, M6 to M64. Salt-spray to 480 hours.' },
                            { n: '04 / Pipes', t: 'Industrial Pipes', d: 'Seamless and ERW, ASTM A106/A335, IBR-certified.' },
                            { n: '05 / Sheet', t: 'Sheet Metal', d: '6kW fiber laser, 300T press brake, MIG/TIG. 48h prototypes.' },
                            { n: '06 / Custom', t: 'Heavy Fabrication', d: 'Pressure vessels, turnkey assemblies, ASME U-Stamp.' },
                            { n: '07 / Service', t: 'Engineering', d: 'DFM review in 48h, CAD support, on-site supervision.' },
                            { n: '08 / Logistics', t: 'PAN-India', d: 'Just-in-time delivery, RFID-tagged sections, IT-tracked.' },
                        ].map((c, i) => (
                            <FadeIn key={c.t} delay={i * 0.05}>
                                <div className="cap-cell">
                                    <div className="cap-num">{c.n}</div>
                                    <h3>{c.t}</h3>
                                    <p>{c.d}</p>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section style={{ padding: 'var(--section) 0' }}>
                <div className="container">
                    <FadeIn>
                        <div className="section-head">
                            <h2>Catalog <span className="accent">highlights.</span></h2>
                            <div className="section-head-text">
                                <p>Our most-requested products — instant quote available via the RFQ calculator.</p>
                            </div>
                        </div>
                    </FadeIn>

                    <div className="product-grid">
                        {products.slice(0, 6).map((p, i) => (
                            <FadeIn key={p._id} delay={Math.min(i * 0.06, 0.4)}>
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
                                            <div className="product-price">
                                                from <strong>₹{p.basePrice}</strong>
                                            </div>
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

            {/* Sectors */}
            <section style={{ padding: '60px 0' }}>
                <div className="container">
                    <FadeIn>
                        <div className="section-head">
                            <h2>Industries <span className="accent">served.</span></h2>
                            <div className="section-head-text">
                                <p>Trusted by Tier-1 contractors, public sector undertakings, and global aerospace primes across seven critical sectors.</p>
                            </div>
                        </div>
                    </FadeIn>

                    <div className="sectors-bar">
                        {SECTORS.map((s) => (
                            <div key={s.name} className="sector-cell">
                                <div className="sector-icon"><i className={`fa-solid ${s.icon}`}></i></div>
                                <div className="sector-name">{s.name}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="process-timeline">
                <div className="container">
                    <FadeIn>
                        <div className="section-head">
                            <h2>How we <span className="accent">deliver.</span></h2>
                            <div className="section-head-text">
                                <p>Five steps from inquiry to install. Average lead time 14–21 days for standard products, 45 days for heavy fabrication.</p>
                            </div>
                        </div>
                    </FadeIn>

                    <div className="timeline-grid">
                        {PROCESS.map((s, i) => (
                            <SlideIn key={s.n} delay={i * 0.08}>
                                <div className="timeline-step">
                                    <div className="timeline-num">{s.n}</div>
                                    <h4>{s.t}</h4>
                                    <p>{s.d}</p>
                                </div>
                            </SlideIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Projects */}
            <section style={{ padding: 'var(--section) 0', background: 'var(--paper)' }}>
                <div className="container">
                    <FadeIn>
                        <div className="section-head">
                            <h2>Recent <span className="accent">case studies.</span></h2>
                            <div className="section-head-text">
                                <p>Live infrastructure programs we've supplied — sea bridges, refineries, wind farms, defence prototypes.</p>
                            </div>
                        </div>
                    </FadeIn>

                    <div className="project-grid">
                        {projects.slice(0, 4).map((p, i) => (
                            <FadeIn key={p._id} delay={Math.min(i * 0.08, 0.3)}>
                                <Link to={`/projects/${p.slug}`} className="project-card">
                                    <div className="project-img">
                                        <img
                                            src={p.coverImage}
                                            alt={p.name}
                                            onError={(e) => { e.currentTarget.src = `https://picsum.photos/seed/${p.slug}/1200/750`; }}
                                        />
                                        <div className="project-img-overlay">
                                            <span className="project-sector">{p.sector.replace('-', ' & ')}</span>
                                        </div>
                                    </div>
                                    <div className="project-body">
                                        <div className="project-client">{p.client} · {p.year}</div>
                                        <h3>{p.name}</h3>
                                        <p>{p.summary}</p>
                                        <div className="project-stats">
                                            {p.stats?.slice(0, 3).map((s, j) => (
                                                <div key={j}>
                                                    <div className="stat-value">{s.value}</div>
                                                    <div className="stat-label">{s.label}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </Link>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta-block">
                <FadeIn>
                    <div className="eyebrow" style={{ color: 'var(--orange)', marginBottom: 24 }}>Ready to build?</div>
                    <h2>Get a <span className="accent">quote</span><br />in 60 seconds.</h2>
                    <p>Pick a product, choose specs, see live pricing. Engineering review within 48h on every RFQ.</p>
                    <Link to="/rfq" className="btn btn-orange">
                        Start an RFQ <i className="fa-solid fa-arrow-right btn-arrow-icon"></i>
                    </Link>
                </FadeIn>
            </section>
        </>
    );
}
