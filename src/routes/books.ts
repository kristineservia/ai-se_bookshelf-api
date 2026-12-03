import { Router } from 'express';
import { getBooks, createBook } from '../controllers/books.js';


const router = Router();

// Register the GET route in the Express router
router.get('/', getBooks);

// Register the POST route in the Express router
router.post('/', createBook);

export default router;