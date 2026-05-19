import { FadeIn, SlideIn } from '../components/Reveal';
import { Link } from 'react-router-dom';

export default function About() {
    return (
        <>
            <header className="page-header">
                <div className="eyebrow">About Helix</div>
                <h1>Six plants. <span className="accent">One supply chain.</span><br />Zero shortcuts.</h1>
                <p>Founded in 2018 in Bhilai. Today, an integrated industrial supplier shipping 2.4M+ tonnes across seven sectors — with the same one-room rule we started with: every job, fully traceable.</p>
            </header>

            <section style={{ padding: 'var(--section) 0' }}>
                <div className="container">
                    <FadeIn>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
                            <div>
                                <div className="eyebrow" style={{ marginBottom: 16 }}>Our story</div>
                                <h2 style={{ fontSize: 'clamp(36px, 5vw, 64px)', letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 24 }}>
                                    Started in <span style={{ color: 'var(--orange)' }}>one shed.</span><br />
                                    Now in six.
                                </h2>
                                <p style={{ fontSize: 17, color: 'var(--ink-soft)', lineHeight: 1.7, marginBottom: 16 }}>
                                    Helix Industrial began in 2018 in a single-shed rolling operation outside Bhilai. Three founders, two old rolling mills, and a deal with a local bridge contractor.
                                </p>
                                <p style={{ fontSize: 17, color: 'var(--ink-soft)', lineHeight: 1.7, marginBottom: 16 }}>
                                    Eight years later — six plants, three states, NADCAP and AS9100D certified, supplying everything from Mumbai's Trans-Harbour Link to HAL's Tejas Mk-2 prototype. Same three founders. Same one rule: every part, fully traceable from mill to site.
                                </p>
                            </div>
                            <SlideIn x={40}>
                                <div style={{ aspectRatio: '4/5', overflow: 'hidden', border: '2px solid var(--ink)' }}>
                                    <img
                                        src="https://images.unsplash.com/photo-1565008576549-57569a49371d?w=1200&q=80"
                                        alt="Helix plant"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                            </SlideIn>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Values grid */}
            <section className="cap-strip">
                <div className="container">
                    <FadeIn>
                        <div className="section-head">
                            <h2>Our <span className="accent">commitments.</span></h2>
                            <div className="section-head-text">
                                <p>Five rules every plant manager, foreman, and welder works to. Posted on every shop wall.</p>
                            </div>
                        </div>
                    </FadeIn>

                    <div className="cap-grid">
                        {[
                            { n: '01', t: 'Mill-direct', d: 'No middlemen. We roll, machine, and fabricate every part we sell.' },
                            { n: '02', t: 'Traceable', d: 'Heat number to laser-etched batch code. Every part, every time.' },
                            { n: '03', t: 'On-time', d: '99.4% on-time delivery. If we miss, the next order is on us.' },
                            { n: '04', t: 'Inspected', d: 'CMM, radiography, salt-spray. 100% on safety-critical, 1-in-50 on rest.' },
                            { n: '05', t: 'Engineered', d: 'DFM review on every RFQ. We tell you how to save before we quote.' },
                            { n: '06', t: 'Certified', d: 'ISO 9001 · AS9100D · NADCAP · IBR · ASME U-Stamp · PED.' },
                            { n: '07', t: 'Carbon-tracked', d: 'CO₂/tonne reported on every batch. 18% reduction since 2022.' },
                            { n: '08', t: 'Open-book', d: 'Audit-ready records on demand. Finance to materials to QA.' },
                        ].map((v, i) => (
                            <FadeIn key={v.n} delay={i * 0.05}>
                                <div className="cap-cell">
                                    <div className="cap-num">{v.n}</div>
                                    <h3>{v.t}</h3>
                                    <p>{v.d}</p>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            <section className="cta-block">
                <FadeIn>
                    <div className="eyebrow" style={{ color: 'var(--orange)', marginBottom: 24 }}>Build with us</div>
                    <h2>Tell us your <span className="accent">specs.</span></h2>
                    <p>Whether it's 50 bolts or 50,000 tonnes — same engineering review, same on-time promise.</p>
                    <Link to="/rfq" className="btn btn-orange">Start an RFQ <i className="fa-solid fa-arrow-right btn-arrow-icon"></i></Link>
                </FadeIn>
            </section>
        </>
    );
}
