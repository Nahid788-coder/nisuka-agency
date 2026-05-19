import express from 'express';
import RFQ from '../models/RFQ.js';
import Product from '../models/Product.js';
import Project from '../models/Project.js';
import Contact from '../models/Contact.js';
import User from '../models/User.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, adminOnly, async (_req, res) => {
    try {
        const [rfqs, products, projects, contacts, users] = await Promise.all([
            RFQ.find({}).lean(),
            Product.countDocuments(),
            Project.countDocuments(),
            Contact.countDocuments({ status: 'new' }),
            User.countDocuments({ role: 'user' }),
        ]);

        const won = rfqs.filter((r) => r.status === 'won');
        const pipelineValue = rfqs.filter((r) => r.status !== 'lost').reduce((s, r) => s + (r.total || 0), 0);
        const wonValue = won.reduce((s, r) => s + (r.total || 0), 0);

        res.json({
            totals: {
                rfqs: rfqs.length,
                pending: rfqs.filter((r) => r.status === 'pending').length,
                pipelineValue: Math.round(pipelineValue),
                wonValue: Math.round(wonValue),
                products,
                projects,
                contacts,
                users,
            },
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

export default router;
