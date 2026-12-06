import { Router } from 'express';
import { createReview } from '../controllers/reviews.js';

const router = Router();

// Register the POST route in the Express router
router.post('/', createReview);

export default router;