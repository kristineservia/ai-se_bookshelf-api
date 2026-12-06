import { Router } from 'express';
import { createReview, getReviews } from '../controllers/reviews.js';

const router = Router();

// Register the POST route in the Express router
router.post('/', createReview);

// Register the GET route in the Express router
router.get('/', getReviews);

export default router;