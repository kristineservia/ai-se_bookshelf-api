import { Router } from 'express';
import { getBooks, createBook, getBookById, updateBook, deleteBook } from '../controllers/books.js';


const router = Router();

// Register the GET route in the Express router
router.get('/', getBooks);

// Register the POST route in the Express router
router.post('/', createBook);

// Register the dynamic GET route in the Express router
router.get('/:id', getBookById);

// Register the dynamic PATCH route in the Express router
router.patch('/:id', updateBook);

// Register the dynamic DELETE route in the Express router
router.delete('/:id', deleteBook);

export default router;