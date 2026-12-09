import { Router } from 'express';
import {
  addMemoryItem,
  getBirthdayContent,
  getWishStats,
  recordCandleWish,
  updateBirthdayContent,
  updateMemoryItem,
} from '../controllers/birthdayController.js';

const router = Router();

router.get('/', getBirthdayContent);
router.put('/', updateBirthdayContent);
router.post('/memories', addMemoryItem);
router.patch('/memories/:memoryId', updateMemoryItem);
router.post('/wish', recordCandleWish);
router.get('/wishes', getWishStats);

export default router;
