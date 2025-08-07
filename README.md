# Bookstore API

A RESTful API for managing a bookstore catalog built with Express.js.

## Features

- Add a new book
- Get all books
- Get a single book by ID
- Update a book's information
- Delete a book

## Installation

```bash
npm install
```

## Running the Server

```bash
npm start
```

The server will start on port 3000.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /books | Return all books |
| POST | /books | Add a new book |
| GET | /books/:id | Return one book by ID |
| PUT | /books/:id | Update a book by ID |
| DELETE | /books/:id | Delete a book by ID |

## Book Object Structure

```json
{
  "id": 1,
  "title": "The Hobbit",
  "author": "J.R.R. Tolkien",
  "genre": "Fantasy",
  "price": 15.99
}
```

## Testing

### Using Postman
1. Import the `Bookstore_API.postman_collection.json` file into Postman
2. Start the server with `npm start`
3. Run the collection tests

### Manual Testing Examples

**Add a new book:**
```bash
POST http://localhost:3000/books
Content-Type: application/json

{
  "title": "The Hobbit",
  "author": "J.R.R. Tolkien",
  "genre": "Fantasy",
  "price": 15.99
}
```

**Get all books:**
```bash
GET http://localhost:3000/books
```

**Get book by ID:**
```bash
GET http://localhost:3000/books/1
```

**Update a book:**
```bash
PUT http://localhost:3000/books/1
Content-Type: application/json

{
  "title": "The Hobbit - Updated",
  "author": "J.R.R. Tolkien",
  "genre": "Fantasy",
  "price": 18.99
}
```

**Delete a book:**
```bash
DELETE http://localhost:3000/books/1
```
