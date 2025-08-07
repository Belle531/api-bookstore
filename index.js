import express from 'express';

const app = express();
const PORT = 3000;

// In-memory storage
let books = [];
let idCounter = 1;

// Middleware
app.use(express.json());

// Routes

// GET all books
app.get('/books', (req, res) => {
  res.json(books);
});

// POST a new book
app.post('/books', (req, res) => {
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

// GET a single book by ID
app.get('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find(book => book.id === id);
  
  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }
  
  res.json(book);
});

// PUT (update) a book by ID
app.put('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const bookIndex = books.findIndex(book => book.id === id);
  
  if (bookIndex === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }
  
  const { title, author, genre, price } = req.body;
  
  // Validate input
  if (!title || !author || !genre || price === undefined) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  
  // Update the book
  books[bookIndex] = {
    id,
    title,
    author,
    genre,
    price,
  };
  
  res.json(books[bookIndex]);
});

// DELETE a book by ID
app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const bookIndex = books.findIndex(book => book.id === id);
  
  if (bookIndex === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }
  
  const deletedBook = books.splice(bookIndex, 1)[0];
  res.json({ message: 'Book deleted successfully', book: deletedBook });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
