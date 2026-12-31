import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  app: { type: String, required: true, trim: true, maxlength: 60 },
  version: { type: String, required: true, trim: true, maxlength: 30 },
  environment: { type: String, required: true, enum: ['development', 'staging', 'production'] },
  status: { type: String, enum: ['pending', 'success', 'failed', 'rolled-back'], default: 'pending' },
  notes: { type: String, trim: true, maxlength: 500 },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

export default mongoose.model('Deployment', schema);
