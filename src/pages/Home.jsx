import { useEffect, useState } from "react";
import { getBooks, addBook, updateBook, deleteBook } from "../api/books";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import BookCard from "../components/BookCard";
import BookForm from "../components/BookForm";

export default function Home({ onLogout }) {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    const res = await getBooks();
    setBooks(res.data);
  };

  const handleAdd = async (book) => {
    await addBook(book);
    loadBooks();
  };

  const handleBorrow = async (book) => {
    await updateBook(book.id, { ...book, available: false });
    loadBooks();
  };

  const handleReturn = async (book) => {
    await updateBook(book.id, { ...book, available: true });
    loadBooks();
  };

  const handleDelete = async (id) => {
    await deleteBook(id);
    loadBooks();
  };

  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.author.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <Navbar onLogout={onLogout} />
      <div className="container mx-auto p-4">
        <SearchBar query={query} setQuery={setQuery} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onBorrow={handleBorrow}
              onReturn={handleReturn}
              onDelete={handleDelete}
            />
          ))}
        </div>
        <div className="mt-6">
          <BookForm onAdd={handleAdd} />
        </div>
      </div>
    </div>
  );
}
