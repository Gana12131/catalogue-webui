import React, { useEffect, useState } from "react";
import BookService from "../services/BookService";
import BookForm from "./BookForm";

const BookList = ({ onEdit }) => {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState(null);

  const fetchBooks = async () => {
    try {
      const response = await BookService.getAllBooks();
      setBooks(response.data);
      setError(null);
    } catch (err) {
      console.error("Failed to fetch books:", err);
      setError(err.message || "Error fetching books");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDelete = async (id) => {
    try {
      await BookService.deleteBook(id);
      fetchBooks();
    } catch (err) {
      console.error("Failed to delete book:", err);
      setError(err.message || "Error deleting book");
    }
  };

  return (
    <div className="container">
      <h2>Book Catalogue</h2>
      {error && <div style={{ color: 'red', marginBottom: '8px' }}>Error: {error}</div>}
      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>ISBN Number</th>
            <th>Publish Number</th>
            <th>Price</th>
            <th>Book Type</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.id}</td>
              <td>{book.name}</td>
              <td>{book.isbnNumber}</td>
              <td>{book.publishNumber}</td>
              <td>{book.price}</td>
              <td>{book.bookType}</td>
              <td>
                <button onClick={() => onEdit(book)}>Edit</button>
                <button onClick={() => handleDelete(book.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookList;