import express from 'express';
import Contact from '../models/Contact.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const c = await Contact.create(req.body);
        res.status(201).json(c);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.get('/', protect, adminOnly, async (req, res) => {
    res.json(await Contact.find({}).sort('-createdAt'));
});

router.put('/:id', protect, adminOnly, async (req, res) => {
    const c = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!c) return res.status(404).json({ message: 'Not found' });
    res.json(c);
});

export default router;
