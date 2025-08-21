import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';


const router = Router();

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const emailNorm = String(email).trim().toLowerCase();
    if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(emailNorm)) {
      return res.status(400).json({ error: 'Invalid email' });
    }
    if (!password || password.length < 6) {
      return res.status(400).json({ error: 'Password too short' });
    }
    const exists = await User.findOne({ email: emailNorm });
    if (exists) return res.status(400).json({ error: 'Email already registered' });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email: emailNorm, password: hash });
    return res.json({ message: 'Registered', user: { id: user.id, name: user.name, email: user.email } });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const emailNorm = String(email).trim().toLowerCase();
    const user = await User.findOne({ email: emailNorm });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    return res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Server error' });
  }
});

export default router;
