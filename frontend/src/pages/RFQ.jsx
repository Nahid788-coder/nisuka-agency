import { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { useFetch, useMutation } from '../hooks/useFetch';
import { useAuth } from '../context/AuthContext';
import { FadeIn } from '../components/Reveal';

const LEAD_OPTIONS = [
    { name: 'Standard', value: 'standard', mul: 1, days: '14–21 days' },
    { name: 'Expedited', value: 'expedited', mul: 1.18, days: '7–10 days' },
    { name: 'Urgent', value: 'urgent', mul: 1.4, days: '3–5 days' },
];

const STEPS = ['Product', 'Material', 'Finish', 'Quantity', 'Lead Time', 'Details'];

export default function RFQ() {
    const { productId } = useParams();
    const nav = useNavigate();
    const { user } = useAuth();

    const { data: productsData } = useFetch('/products');
    const products = productsData || [];
    const { mutate: createRFQ, loading: submitting } = useMutation('/rfqs');

    const [step, setStep] = useState(0);
    const [form, setForm] = useState({
        product: null,
        material: '',
        materialMul: 1,
        finish: '',
        finishMul: 1,
        quantity: 100,
        dimensions: '',
        leadTime: 'standard',
        leadMul: 1,
        notes: '',
        customerName: user?.name || '',
        customerEmail: user?.email || '',
        customerPhone: '',
        company: user?.company || '',
    });

    useEffect(() => {
        if (user) setForm((f) => ({
            ...f,
            customerName: user.name || f.customerName,
            customerEmail: user.email || f.customerEmail,
            company: user.company || f.company,
        }));
    }, [user]);

    // Auto-select product if URL has productId
    useEffect(() => {
        if (productId && products.length > 0) {
            const p = products.find((x) => x._id === productId || x.slug === productId);
            if (p && form.product?._id !== p._id) {
                setForm((f) => ({ ...f, product: p }));
                setStep(1);
            }
        }
    }, [productId, products, form.product?._id]);

    const live = useMemo(() => {
        if (!form.product) return null;
        const base = form.product.basePrice;
        const unit = base * form.materialMul * form.finishMul * form.leadMul;
        const subtotal = unit * Number(form.quantity || 0);
        const taxes = subtotal * 0.18;
        const total = subtotal + taxes;

        // Breakdown contributions for animated bars
        const matAdd = (form.materialMul - 1) * base;
        const finAdd = (form.finishMul - 1) * base * form.materialMul;
        const leadAdd = (form.leadMul - 1) * base * form.materialMul * form.finishMul;
        const totalAdd = unit;
        const bars = [
            { label: 'Base', value: base, pct: (base / totalAdd) * 100 },
            { label: 'Material premium', value: matAdd, pct: (matAdd / totalAdd) * 100 },
            { label: 'Finish premium', value: finAdd, pct: (finAdd / totalAdd) * 100 },
            { label: 'Lead time premium', value: leadAdd, pct: (leadAdd / totalAdd) * 100 },
        ];

        return { unit, subtotal, taxes, total, bars };
    }, [form]);

    const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
    const prev = () => setStep((s) => Math.max(s - 1, 0));

    const submit = async () => {
        if (!form.product) return toast.error('Pick a product');
        if (!form.customerName || !form.customerEmail || !form.customerPhone) return toast.error('Fill contact details');
        try {
            const r = await createRFQ({
                product: form.product._id,
                material: form.material || (form.product.materials?.[0]?.name),
                finish: form.finish || (form.product.finishes?.[0]?.name),
                quantity: Number(form.quantity),
                dimensions: form.dimensions,
                leadTime: form.leadTime,
                notes: form.notes,
                customerName: form.customerName,
                customerEmail: form.customerEmail,
                customerPhone: form.customerPhone,
                company: form.company,
            });
            toast.success(`RFQ ${r.rfqNumber} submitted — engineering will respond in 48h.`);
            nav(user ? '/my-rfqs' : '/');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Submission failed');
        }
    };

    return (
        <>
            <header className="page-header">
                <div className="eyebrow">RFQ Calculator · Step {step + 1} of {STEPS.length}</div>
                <h1>Build a quote in <span className="accent">60 seconds.</span></h1>
                <p>Pick a product, configure specs, and watch live pricing update as you go. Engineering review on every submission.</p>
            </header>

            <section className="rfq-section">
                <div className="container rfq-container">
                    <div className="rfq-grid">
                        <div className="rfq-intro">
                            <FadeIn>
                                <div className="eyebrow" style={{ color: 'var(--orange)', marginBottom: 16 }}>How it works</div>
                                <h2>Live pricing.<br /><span className="accent">No surprises.</span></h2>
                                <p>Our calculator pulls from live mill pricing, applies material and finish multipliers, and adds your selected lead-time premium. The number you see is the number you get on the formal quote — minus a small engineering review adjustment.</p>

                                <ul className="rfq-features">
                                    <li>Mill-direct base pricing — no middlemen markup</li>
                                    <li>Five materials with verified mill certs (MTC)</li>
                                    <li>Five finishes from mill to mirror polish</li>
                                    <li>Three lead-time bands — standard to urgent</li>
                                    <li>18% GST included on final total</li>
                                </ul>

                                {live && (
                                    <div style={{ marginTop: 32, padding: 24, background: 'rgba(255, 87, 34, 0.1)', border: '1px solid var(--orange)' }}>
                                        <div className="eyebrow" style={{ color: 'var(--orange)', marginBottom: 8 }}>Running estimate</div>
                                        <div style={{ fontFamily: 'var(--serif)', fontSize: 48, fontWeight: 700, color: 'var(--orange)', letterSpacing: '-0.02em', lineHeight: 1 }}>
                                            ₹{Math.round(live.total).toLocaleString('en-IN')}
                                        </div>
                                        <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'rgba(250,250,247,0.6)', marginTop: 6, textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                                            Inclusive of all taxes · {form.quantity} {form.product?.priceUnit?.replace('per-', '')}
                                        </div>
                                    </div>
                                )}
                            </FadeIn>
                        </div>

                        <FadeIn delay={0.2}>
                            <div className="rfq-card">
                                {/* Step bar */}
                                <div className="rfq-step-bar">
                                    {STEPS.map((s, i) => (
                                        <div
                                            key={s}
                                            className={`rfq-step-pill ${i === step ? 'active' : i < step ? 'done' : ''}`}
                                        />
                                    ))}
                                </div>
                                <div className="rfq-step-label">Step {step + 1} / {STEPS.length} · {STEPS[step]}</div>

                                <AnimatePresence mode="wait">
                                    {step === 0 && (
                                        <motion.div
                                            key="step-0"
                                            initial={{ opacity: 0, x: 30 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -30 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <h3 className="rfq-step-title">Pick a product</h3>
                                            <div className="rfq-options">
                                                {products.map((p) => (
                                                    <button
                                                        key={p._id}
                                                        type="button"
                                                        onClick={() => setForm({ ...form, product: p, material: p.materials?.[0]?.name || '', materialMul: p.materials?.[0]?.multiplier || 1, finish: p.finishes?.[0]?.name || '', finishMul: p.finishes?.[0]?.multiplier || 1 })}
                                                        className={`rfq-option ${form.product?._id === p._id ? 'selected' : ''}`}
                                                    >
                                                        <div className="rfq-option-name">{p.name}</div>
                                                        <div className="rfq-option-mul">from ₹{p.basePrice} {p.priceUnit?.replace('per-', '/')}</div>
                                                    </button>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}

                                    {step === 1 && form.product && (
                                        <motion.div
                                            key="step-1"
                                            initial={{ opacity: 0, x: 30 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -30 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <h3 className="rfq-step-title">Choose material</h3>
                                            <div className="rfq-options">
                                                {(form.product.materials || []).map((m) => (
                                                    <button
                                                        key={m.name}
                                                        type="button"
                                                        onClick={() => setForm({ ...form, material: m.name, materialMul: m.multiplier })}
                                                        className={`rfq-option ${form.material === m.name ? 'selected' : ''}`}
                                                    >
                                                        <div className="rfq-option-name">{m.name}</div>
                                                        <div className="rfq-option-mul">×{m.multiplier} ({m.multiplier > 1 ? '+' : ''}{Math.round((m.multiplier - 1) * 100)}%)</div>
                                                    </button>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}

                                    {step === 2 && form.product && (
                                        <motion.div
                                            key="step-2"
                                            initial={{ opacity: 0, x: 30 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -30 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <h3 className="rfq-step-title">Surface finish</h3>
                                            <div className="rfq-options">
                                                {(form.product.finishes || []).map((f) => (
                                                    <button
                                                        key={f.name}
                                                        type="button"
                                                        onClick={() => setForm({ ...form, finish: f.name, finishMul: f.multiplier })}
                                                        className={`rfq-option ${form.finish === f.name ? 'selected' : ''}`}
                                                    >
                                                        <div className="rfq-option-name">{f.name}</div>
                                                        <div className="rfq-option-mul">×{f.multiplier} ({f.multiplier > 1 ? '+' : ''}{Math.round((f.multiplier - 1) * 100)}%)</div>
                                                    </button>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}

                                    {step === 3 && form.product && (
                                        <motion.div
                                            key="step-3"
                                            initial={{ opacity: 0, x: 30 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -30 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <h3 className="rfq-step-title">Quantity & dimensions</h3>
                                            <label className="rfq-step-label">Quantity ({form.product.priceUnit?.replace('per-', '')})</label>
                                            <input
                                                type="number"
                                                className="rfq-input"
                                                min={form.product.minQuantity || 1}
                                                value={form.quantity}
                                                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                                            />
                                            <small style={{ color: 'var(--steel)', fontFamily: 'var(--mono)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.15em' }}>
                                                Min order: {form.product.minQuantity} {form.product.priceUnit?.replace('per-', '')}
                                            </small>

                                            <label className="rfq-step-label" style={{ marginTop: 24 }}>Dimensions / spec (optional)</label>
                                            <textarea
                                                className="rfq-textarea"
                                                placeholder="e.g. ISMB 200, 12m length, 6m sections"
                                                value={form.dimensions}
                                                onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                                            />
                                        </motion.div>
                                    )}

                                    {step === 4 && form.product && (
                                        <motion.div
                                            key="step-4"
                                            initial={{ opacity: 0, x: 30 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -30 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <h3 className="rfq-step-title">Lead time</h3>
                                            <div className="rfq-options" style={{ gridTemplateColumns: '1fr' }}>
                                                {LEAD_OPTIONS.map((l) => (
                                                    <button
                                                        key={l.value}
                                                        type="button"
                                                        onClick={() => setForm({ ...form, leadTime: l.value, leadMul: l.mul })}
                                                        className={`rfq-option ${form.leadTime === l.value ? 'selected' : ''}`}
                                                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                                                    >
                                                        <div>
                                                            <div className="rfq-option-name">{l.name}</div>
                                                            <div className="rfq-option-mul">{l.days}</div>
                                                        </div>
                                                        <div style={{ fontFamily: 'var(--mono)', fontSize: 13, fontWeight: 600 }}>
                                                            {l.mul === 1 ? 'No premium' : `+${Math.round((l.mul - 1) * 100)}%`}
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}

                                    {step === 5 && form.product && live && (
                                        <motion.div
                                            key="step-5"
                                            initial={{ opacity: 0, x: 30 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -30 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <h3 className="rfq-step-title">Your details</h3>

                                            {/* Pricing summary with animated bars */}
                                            <div className="rfq-summary">
                                                <div className="rfq-summary-row"><span>Product</span><strong>{form.product.name}</strong></div>
                                                <div className="rfq-summary-row"><span>Material</span><strong>{form.material}</strong></div>
                                                <div className="rfq-summary-row"><span>Finish</span><strong>{form.finish}</strong></div>
                                                <div className="rfq-summary-row"><span>Quantity</span><strong>{form.quantity} {form.product.priceUnit?.replace('per-', '')}</strong></div>
                                                <div className="rfq-summary-row"><span>Unit price</span><strong>₹{Math.round(live.unit).toLocaleString('en-IN')}</strong></div>
                                                <div className="rfq-summary-row"><span>Subtotal</span><strong>₹{Math.round(live.subtotal).toLocaleString('en-IN')}</strong></div>
                                                <div className="rfq-summary-row"><span>GST 18%</span><strong>₹{Math.round(live.taxes).toLocaleString('en-IN')}</strong></div>
                                                <div className="rfq-summary-row total"><span>Total</span><span>₹{Math.round(live.total).toLocaleString('en-IN')}</span></div>

                                                <div className="rfq-bars">
                                                    {live.bars.map((b) => (
                                                        <div key={b.label} className="rfq-bar-row">
                                                            <span style={{ minWidth: 130 }}>{b.label}</span>
                                                            <div className="rfq-bar-track">
                                                                <motion.div
                                                                    className="rfq-bar-fill"
                                                                    initial={{ width: 0 }}
                                                                    animate={{ width: `${Math.max(0, b.pct)}%` }}
                                                                    transition={{ duration: 0.6 }}
                                                                />
                                                            </div>
                                                            <span style={{ minWidth: 70, textAlign: 'right' }}>₹{Math.round(b.value)}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <input
                                                type="text"
                                                className="rfq-input"
                                                placeholder="Full name *"
                                                value={form.customerName}
                                                onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                                            />
                                            <input
                                                type="email"
                                                className="rfq-input"
                                                placeholder="Work email *"
                                                value={form.customerEmail}
                                                onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
                                            />
                                            <input
                                                type="tel"
                                                className="rfq-input"
                                                placeholder="Phone *"
                                                value={form.customerPhone}
                                                onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                                            />
                                            <input
                                                type="text"
                                                className="rfq-input"
                                                placeholder="Company (optional)"
                                                value={form.company}
                                                onChange={(e) => setForm({ ...form, company: e.target.value })}
                                            />
                                            <textarea
                                                className="rfq-textarea"
                                                placeholder="Additional notes (optional)"
                                                value={form.notes}
                                                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                                            />
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <div className="rfq-actions">
                                    {step > 0 ? (
                                        <button type="button" className="rfq-back" onClick={prev}>← Back</button>
                                    ) : <span />}

                                    {step < STEPS.length - 1 ? (
                                        <button
                                            type="button"
                                            className="btn btn-primary"
                                            onClick={next}
                                            disabled={step === 0 && !form.product}
                                        >
                                            Continue <i className="fa-solid fa-arrow-right btn-arrow-icon"></i>
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            className="btn btn-orange"
                                            onClick={submit}
                                            disabled={submitting}
                                        >
                                            {submitting ? <><span className="loader"></span> Submitting...</> : <>Submit RFQ <i className="fa-solid fa-paper-plane btn-arrow-icon"></i></>}
                                        </button>
                                    )}
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>
        </>
    );
}
