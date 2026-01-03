import axios from 'axios';

const API_BASE_URL = "http://localhost:8080/api/books";

class BookService {

  getAllBooks() {
    return axios.get(`${API_BASE_URL}/getAllBooks`);
  }

  addBook(book) {
    return axios.post(`${API_BASE_URL}/save`, book);
  }

  updateBook(id, book) {
    return axios.put(`${API_BASE_URL}/update/${id}`, book);
  }

  deleteBook(id) {
    return axios.delete(`${API_BASE_URL}/delete/${id}`);
  }
}

export default new BookService();