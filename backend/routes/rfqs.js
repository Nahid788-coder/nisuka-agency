import express from 'express';
import RFQ from '../models/RFQ.js';
import Product from '../models/Product.js';
import { protect, adminOnly, optional } from '../middleware/auth.js';

const router = express.Router();

const LEAD_MULTIPLIERS = {
    standard: 1,
    expedited: 1.18,
    urgent: 1.4,
};

router.post('/', optional, async (req, res) => {
    try {
        const data = req.body;
        if (!data.product || !data.customerName || !data.customerEmail || !data.customerPhone || !data.quantity) {
            return res.status(400).json({ message: 'Missing required fields' });
        }
        const product = await Product.findById(data.product);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        const matMul = (product.materials || []).find((m) => m.name === data.material)?.multiplier || 1;
        const finMul = (product.finishes || []).find((f) => f.name === data.finish)?.multiplier || 1;
        const leadMul = LEAD_MULTIPLIERS[data.leadTime] || 1;

        const unitPrice = +(product.basePrice * matMul * finMul * leadMul).toFixed(2);
        const subtotal = +(unitPrice * Number(data.quantity)).toFixed(2);
        const taxes = +(subtotal * 0.18).toFixed(2);
        const total = +(subtotal + taxes).toFixed(2);

        const rfq = await RFQ.create({
            ...data,
            user: req.user?._id,
            productName: product.name,
            materialMultiplier: matMul,
            finishMultiplier: finMul,
            leadMultiplier: leadMul,
            basePrice: product.basePrice,
            unitPrice, subtotal, taxes, total,
        });
        res.status(201).json(rfq);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.get('/my', protect, async (req, res) => {
    res.json(await RFQ.find({ user: req.user._id }).sort('-createdAt'));
});

router.get('/', protect, adminOnly, async (req, res) => {
    const { status } = req.query;
    const filter = status ? { status } : {};
    res.json(await RFQ.find(filter).sort('-createdAt'));
});

router.put('/:id', protect, adminOnly, async (req, res) => {
    const r = await RFQ.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!r) return res.status(404).json({ message: 'Not found' });
    res.json(r);
});

export default router;
