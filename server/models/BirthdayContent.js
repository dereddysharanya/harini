import mongoose from 'mongoose';

const heroPhotoSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    url: { type: String, required: true },
    alt: { type: String, required: true },
    caption: { type: String, default: '' },
    frameStyle: {
      type: String,
      enum: ['arched', 'rounded', 'oval', 'polaroid'],
      default: 'rounded',
    },
  },
  { _id: false }
);

const journeyMemorySchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    url: { type: String, required: true },
    alt: { type: String, required: true },
    title: { type: String, required: true },
    caption: { type: String, required: true },
    dateLabel: { type: String, default: 'Sweet Memory' },
    layoutStyle: {
      type: String,
      enum: ['polaroid', 'scrapbook', 'postcard', 'film'],
      default: 'polaroid',
    },
    tilt: { type: Number, default: 0 },
    order: { type: Number, default: 0 },
  },
  { _id: false }
);

const birthdayContentSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      default: 'harini-birthday-story',
    },
    recipientName: { type: String, default: 'Harini' },
    hero: {
      title: { type: String, required: true },
      subtitle: { type: String, required: true },
      scrollPrompt: { type: String, required: true },
      photos: [heroPhotoSchema],
    },
    journey: {
      sectionLabel: { type: String, default: 'Chapter II' },
      sectionTitle: { type: String, required: true },
      sectionSubtitle: { type: String, required: true },
      memories: [journeyMemorySchema],
    },
    letter: {
      sectionLabel: { type: String, default: 'Chapter III' },
      promptText: { type: String, required: true },
      tapHint: { type: String, default: 'Tap the wax seal to open your letter' },
      greeting: { type: String, required: true },
      paragraphs: [{ type: String, required: true }],
      closing: { type: String, required: true },
      signature: { type: String, required: true },
    },
    cake: {
      sectionLabel: { type: String, default: 'Chapter IV' },
      wishText: { type: String, required: true },
      tapHint: { type: String, default: 'Tap the candle to light it and make your wish' },
      litText: { type: String, default: 'Close your eyes and make a wish...' },
      extinguishedText: {
        type: String,
        default: 'Your wish is on its way to the stars ✨',
      },
    },
    finalSurprise: {
      sectionLabel: { type: String, default: 'Chapter V' },
      heading: { type: String, required: true },
      paragraphs: [{ type: String, required: true }],
      closingBanner: { type: String, required: true },
      footerNote: { type: String, required: true },
    },
  },
  {
    timestamps: true,
  }
);

const BirthdayContent = mongoose.model('BirthdayContent', birthdayContentSchema);

export default BirthdayContent;
