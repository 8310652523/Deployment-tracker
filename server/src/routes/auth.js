import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { checkCredentials } from '../validate.js';

const router = Router();
const sign = (user) => jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });
const fail = (status, message) => Object.assign(new Error(message), { status });

router.post('/register', async (req, res, next) => {
  try {
    const problem = checkCredentials(req.body);
    if (problem) throw fail(400, problem);
    const { email, password } = req.body;
    const user = await User.create({ email, passwordHash: await bcrypt.hash(password, 10) });
    res.status(201).json({ token: sign(user) });
  } catch (err) { next(err); }
});

router.post('/login', async (req, res, next) => {
  try {
    const problem = checkCredentials(req.body);
    if (problem) throw fail(400, problem);
    const user = await User.findOne({ email: req.body.email.toLowerCase() });
    if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash)))
      throw fail(401, 'Wrong email or password');
    res.json({ token: sign(user) });
  } catch (err) { next(err); }
});

export default router;
