import express from 'express';

let books = [
  { title: 'The Witchcraft of Profanity', author: 'Kenneth Scott', genre: 'Spiritual', id: 1, price: 11.99 },
];

let idCounter = 2; // Start from 2, since 1 is taken

const router = express.Router();

// GET all books
router.get('/books', (req, res) => {
  res.json(books);
});

// POST a new book
router.post('/books', (req, res) => {
  const { title, author, genre, price } = req.body;

  // Validate input
  if (!title || !author || !genre || price === undefined) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const newBook = {
    id: idCounter++,
    title,
    author,
    genre,
    price,
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

export default router;