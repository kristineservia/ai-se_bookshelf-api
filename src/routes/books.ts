import { Router } from 'express';
import { getBooks, createBook, getBookById } from '../controllers/books.js';


const router = Router();

// Register the GET route in the Express router
router.get('/', getBooks);

// Register the POST route in the Express router
router.post('/', createBook);

// Register the dynamic GET route in the Express router
router.get('/:id', getBookById);

export default router;