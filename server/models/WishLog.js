import mongoose from 'mongoose';

const wishLogSchema = new mongoose.Schema(
  {
    recipientName: { type: String, default: 'Harini' },
    litAt: { type: Date, default: Date.now },
    deviceType: { type: String, default: 'web' },
  },
  {
    timestamps: true,
  }
);

const WishLog = mongoose.model('WishLog', wishLogSchema);

export default WishLog;
