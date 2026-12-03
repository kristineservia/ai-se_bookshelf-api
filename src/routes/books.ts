import { Router } from 'express';
import { getBooks } from '../controllers/books.js';


const router = Router();

//Registered GET route in the Express router
router.get('/', getBooks);

export default router;