import type { Request, Response } from 'express';
import Review from '../models/review.js';
import mongoose from 'mongoose';

const createReview = async (req: Request, res: Response) => {

    // Extract the submitted data
    const { text, rating, bookId } = req.body;

    // Validate the book identifier ObjectID
    if (!mongoose.Types.ObjectId.isValid(String(bookId))) {
        return res.status(400).send({ message: 'Invalid ID' });
    }

    // Create the review document
    const review = await Review.create({
        text,
        rating,
        book: String(bookId)
    });

    // Return the HTTP response
    res.status(201).send(review);
};


export { createReview };