import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

const sign = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '7d' });

router.post('/register', async (req, res) => {
    try {
        const { name, email, password, company } = req.body;
        if (!name || !email || !password) return res.status(400).json({ message: 'All fields required' });
        const exists = await User.findOne({ email });
        if (exists) return res.status(400).json({ message: 'Email already registered' });
        const user = await User.create({ name, email, password, company });
        res.status(201).json({
            token: sign(user._id),
            user: { id: user._id, name: user.name, email: user.email, company: user.company, role: user.role },
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email }).select('+password');
        if (!user || !(await user.compare(password))) return res.status(401).json({ message: 'Invalid credentials' });
        res.json({
            token: sign(user._id),
            user: { id: user._id, name: user.name, email: user.email, company: user.company, role: user.role },
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.get('/me', protect, (req, res) => {
    res.json({
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            company: req.user.company,
            role: req.user.role,
        },
    });
});

export default router;
