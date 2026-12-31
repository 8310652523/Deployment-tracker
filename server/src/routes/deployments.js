import { Router } from 'express';
import auth from '../middleware/auth.js';
import Deployment from '../models/Deployment.js';

const router = Router();
router.use(auth);

// Only copy allowed fields, so a client cannot set the owner
const pick = (body = {}) => Object.fromEntries(
  ['app', 'version', 'environment', 'status', 'notes']
    .filter((key) => body[key] !== undefined)
    .map((key) => [key, body[key]]));

router.get('/', async (req, res, next) => {
  try {
    const filter = { owner: req.userId };
    for (const key of ['environment', 'status'])
      if (typeof req.query[key] === 'string' && req.query[key]) filter[key] = req.query[key];
    res.json(await Deployment.find(filter).sort({ createdAt: -1 }));
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    res.status(201).json(await Deployment.create({ ...pick(req.body), owner: req.userId }));
  } catch (err) { next(err); }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const item = await Deployment.findOneAndUpdate(
      { _id: req.params.id, owner: req.userId }, pick(req.body), { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: 'Deployment not found' });
    res.json(item);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const item = await Deployment.findOneAndDelete({ _id: req.params.id, owner: req.userId });
    if (!item) return res.status(404).json({ message: 'Deployment not found' });
    res.status(204).end();
  } catch (err) { next(err); }
});

export default router;
