import express from 'express';
import Product from '../models/Product.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
    const { category, featured } = req.query;
    const filter = { active: true };
    if (category && category !== 'all') filter.category = category;
    if (featured === 'true') filter.featured = true;
    res.json(await Product.find(filter).sort('-featured -createdAt'));
});

router.get('/:slug', async (req, res) => {
    const p = await Product.findOne({ slug: req.params.slug });
    if (!p) return res.status(404).json({ message: 'Product not found' });
    res.json(p);
});

router.post('/', protect, adminOnly, async (req, res) => {
    try {
        const p = await Product.create(req.body);
        res.status(201).json(p);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.put('/:id', protect, adminOnly, async (req, res) => {
    const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!p) return res.status(404).json({ message: 'Not found' });
    res.json(p);
});

router.delete('/:id', protect, adminOnly, async (req, res) => {
    const p = await Product.findByIdAndDelete(req.params.id);
    if (!p) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
});

export default router;
