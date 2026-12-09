import mongoose from 'mongoose';
import BirthdayContent from '../models/BirthdayContent.js';
import WishLog from '../models/WishLog.js';
import { defaultBirthdayData } from '../seed/defaultBirthdayData.js';

const STORY_SLUG = 'harini-birthday-story';
const isMongoReady = () => mongoose.connection.readyState === 1;

/**
 * GET /api/birthday
 * Retrieves Harini's birthday storybook content from MongoDB.
 * Auto-seeds the initial story document if none exists yet.
 */
export async function getBirthdayContent(req, res, next) {
  try {
    if (!isMongoReady()) {
      return res.json({
        success: true,
        source: 'fallback',
        data: defaultBirthdayData,
      });
    }

    let content = await BirthdayContent.findOne({ slug: STORY_SLUG }).lean();

    if (!content) {
      content = await BirthdayContent.create(defaultBirthdayData);
      content = content.toObject();
    }

    // Ensure journey memories are always returned in narrative order
    if (content.journey?.memories?.length) {
      content.journey.memories.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    }

    res.json({
      success: true,
      data: content,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/birthday
 * Updates birthday messages, photos, or captions in MongoDB.
 */
export async function updateBirthdayContent(req, res, next) {
  try {
    const allowedSections = ['hero', 'journey', 'letter', 'cake', 'finalSurprise', 'recipientName'];
    const updates = {};

    for (const key of allowedSections) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    const updated = await BirthdayContent.findOneAndUpdate(
      { slug: STORY_SLUG },
      { $set: updates },
      { new: true, runValidators: true, upsert: true }
    ).lean();

    res.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * PATCH /api/birthday/memories/:memoryId
 * Updates a single memory card's caption, title, dateLabel, or image URL.
 */
export async function updateMemoryItem(req, res, next) {
  try {
    const { memoryId } = req.params;
    const { url, alt, title, caption, dateLabel, layoutStyle } = req.body;

    const story = await BirthdayContent.findOne({ slug: STORY_SLUG });
    if (!story) {
      return res.status(404).json({ success: false, message: 'Birthday story not found.' });
    }

    const memory = story.journey.memories.find((item) => item.id === memoryId);
    if (!memory) {
      return res.status(404).json({ success: false, message: 'Memory item not found.' });
    }

    if (url !== undefined) memory.url = url;
    if (alt !== undefined) memory.alt = alt;
    if (title !== undefined) memory.title = title;
    if (caption !== undefined) memory.caption = caption;
    if (dateLabel !== undefined) memory.dateLabel = dateLabel;
    if (layoutStyle !== undefined) memory.layoutStyle = layoutStyle;

    await story.save();

    res.json({
      success: true,
      data: memory,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/birthday/memories
 * Appends a new photo memory to the journey section.
 */
export async function addMemoryItem(req, res, next) {
  try {
    const { url, alt, title, caption, dateLabel, layoutStyle, tilt } = req.body;

    if (!url || !title || !caption) {
      return res.status(400).json({
        success: false,
        message: 'url, title, and caption are required to add a memory.',
      });
    }

    const story = await BirthdayContent.findOne({ slug: STORY_SLUG });
    if (!story) {
      return res.status(404).json({ success: false, message: 'Birthday story not found.' });
    }

    const nextOrder = story.journey.memories.length + 1;
    const newMemory = {
      id: `memory-${Date.now()}`,
      url,
      alt: alt || title,
      title,
      caption,
      dateLabel: dateLabel || `Chapter ${String(nextOrder).padStart(2, '0')}`,
      layoutStyle: layoutStyle || 'polaroid',
      tilt: typeof tilt === 'number' ? tilt : nextOrder % 2 === 0 ? 2 : -2,
      order: nextOrder,
    };

    story.journey.memories.push(newMemory);
    await story.save();

    res.status(201).json({
      success: true,
      data: newMemory,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/birthday/wish
 * Logs each time Harini lights the birthday candle and makes a wish.
 */
export async function recordCandleWish(req, res, next) {
  try {
    if (!isMongoReady()) {
      return res.status(202).json({
        success: true,
        source: 'fallback',
        data: { wish: null, totalWishes: 1 },
      });
    }

    const deviceType = req.body?.deviceType || 'web';
    const wish = await WishLog.create({
      recipientName: 'Harini',
      deviceType,
    });

    const totalWishes = await WishLog.countDocuments();

    res.status(201).json({
      success: true,
      data: {
        wish,
        totalWishes,
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/birthday/wishes
 * Returns total candle wishes recorded in MongoDB.
 */
export async function getWishStats(req, res, next) {
  try {
    const totalWishes = await WishLog.countDocuments();
    const recentWishes = await WishLog.find().sort({ litAt: -1 }).limit(10).lean();

    res.json({
      success: true,
      data: {
        totalWishes,
        recentWishes,
      },
    });
  } catch (error) {
    next(error);
  }
}
