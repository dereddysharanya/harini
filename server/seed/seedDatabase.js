import dotenv from 'dotenv';
import { connectDatabase } from '../config/db.js';
import BirthdayContent from '../models/BirthdayContent.js';
import { defaultBirthdayData } from './defaultBirthdayData.js';

dotenv.config();

/**
 * Ensures the default birthday story exists in MongoDB.
 * Safe to call on server boot when the collection is empty.
 */
export async function seedIfEmpty() {
  const existing = await BirthdayContent.findOne({ slug: defaultBirthdayData.slug });
  if (!existing) {
    await BirthdayContent.create(defaultBirthdayData);
    console.log('Seeded default birthday story for Harini into MongoDB.');
  }
}

async function runCliSeed() {
  try {
    const mongoUri =
      process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/harini-birthday';
    await connectDatabase(mongoUri);

    await BirthdayContent.findOneAndUpdate(
      { slug: defaultBirthdayData.slug },
      defaultBirthdayData,
      { upsert: true, new: true, runValidators: true }
    );

    console.log('Successfully seeded/reset Harini birthday content in MongoDB.');
    process.exit(0);
  } catch (error) {
    console.error('Failed to seed database:', error.message);
    process.exit(1);
  }
}

// Execute CLI seed only when invoked directly via `npm run seed`
const isDirectRun =
  process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('seedDatabase.js');

if (isDirectRun) {
  runCliSeed();
}
