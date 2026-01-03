import React, { useState } from "react";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";

const App = () => {
  const [selectedBook, setSelectedBook] = useState(null);
  const [refresh, setRefresh] = useState(false);

  return (
    <div className="App">
      <h2>Book Catalogue Management</h2>
      <BookForm
        currentBook={selectedBook}
        refreshList={() => setRefresh(!refresh)}
        clearSelection={() => setSelectedBook(null)}
      />
      <BookList
        key={refresh}
        onEdit={setSelectedBook}
      />
    </div>
  );
};

export default App;