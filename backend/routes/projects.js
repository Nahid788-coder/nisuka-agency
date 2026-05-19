import express from 'express';
import Project from '../models/Project.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
    const { sector, featured } = req.query;
    const filter = { published: true };
    if (sector && sector !== 'all') filter.sector = sector;
    if (featured === 'true') filter.featured = true;
    res.json(await Project.find(filter).sort('-featured -year'));
});

router.get('/:slug', async (req, res) => {
    const p = await Project.findOne({ slug: req.params.slug, published: true });
    if (!p) return res.status(404).json({ message: 'Project not found' });
    res.json(p);
});

router.post('/', protect, adminOnly, async (req, res) => {
    try {
        const p = await Project.create(req.body);
        res.status(201).json(p);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.put('/:id', protect, adminOnly, async (req, res) => {
    const p = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!p) return res.status(404).json({ message: 'Not found' });
    res.json(p);
});

router.delete('/:id', protect, adminOnly, async (req, res) => {
    const p = await Project.findByIdAndDelete(req.params.id);
    if (!p) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
});

export default router;
