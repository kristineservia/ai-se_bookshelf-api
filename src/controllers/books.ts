import type { Request, Response } from 'express';
import Book from '../models/book.js';

const getBooks = async (req: Request, res: Response) => {
    const books = await Book.find({});

    res.send(books);
};

const createBook = async (req: Request, res: Response) => {
    
    // Extract the submitted data
    const { title, genre, year, tags } = req.body;

    // Create the database document
    const book = await Book.create({
        title,
        genre,
        year,
        tags
    });

    // Return the HTTP response
    res.status(201).send(book);
};

const getBookById = async (req: Request, res: Response) => {
    
    // Extract the document identifier
    const { id } = req.params;

    // Retrieve the book document
    const book = await Book.findById(id);

    // Handle the document-not-found scenario
    if (!book) {
        res.status(404).send({ message: 'Book not found' });
        return;
    }

    // Return the HTTP response
    res.send(book);
};

const updateBook = async (req: Request, res: Response) => {
    
    // Extract the document identifier
    const { id } = req.params;

    // Extract the submitted title data
    const { title } = req.body;

    // Update the book document
    const book = await Book.findByIdAndUpdate(
        id,
        { title },
        { returnDocument: 'after' }
    );

    // Handle the document-not-found scenario
    if (!book) {
        res.status(404).send({ message: 'Book not found' });
        return;
    }

    // Return the HTTP response
    res.send(book);
};

const deleteBook = async (req: Request, res: Response) => {

    // Extract the document identifier
    const { id } = req.params;

    // Delete the book document
    const book = await Book.findByIdAndDelete(id);

    // Handle the document-not-found scenario
    if (!book) {
        res.status(404).send({ message: 'Book not found' });
        return;
    }

    // Return the HTTP response
    res.status(200).send({ message: 'Book successfully deleted' });

};

export { getBooks, createBook, getBookById, updateBook, deleteBook };