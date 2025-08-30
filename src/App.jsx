
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

 import React, { useState } from "react";
 import { FaSearch } from "react-icons/fa";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchType, setSearchType] = useState("title"); // default is title

  // Fetch books from Open Library API
  const searchBooks = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}`
      );
      const data = await res.json();
      setBooks(data.docs.slice(0, 20)); // show only first 20
    } catch (error) {
      console.error("Error fetching books:", error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4 sm:p-6">
      {/* Header */}
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-blue-600 text-center">
        📚 Book Finder
      </h1>

      {/* Search bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6 w-full max-w-xl">
        <input
          type="text"
          placeholder="Search for books..."
          className="flex-1 p-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchBooks()}
        />
        <button
          onClick={searchBooks}
          className="flex items-center justify-center gap-2 bg-blue-500 text-white px-4 py-3 rounded-lg hover:bg-blue-600 transition"
        >
          <FaSearch /> <span className=" sm:inline">Search</span>
        </button>
      </div>

      {/* Loading state */}
      {loading && <p className="text-gray-600">Loading books...</p>}
      {/* No results message */}
{!loading && books.length === 0 && query && (
  <p className="text-red-500 text-lg font-medium mt-4">
     No books found for "{query}".
  </p>
)}

      {/* Books grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        {books.map((book, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center hover:shadow-lg transition"
          >
            {/* Book cover */}
            {book.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                alt={book.title}
                className="w-32 h-48 object-cover rounded mb-3"
              />
            ) : (
              <div className="w-32 h-48 bg-gray-300 flex items-center justify-center rounded mb-3">
                No Cover
              </div>
            )}

            {/* Book title */}
            <h2 className="text-lg font-semibold text-center">{book.title}</h2>

            {/* Author */}
            <p className="text-sm text-gray-600 mt-1">
              {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
            </p>

            {/* Year */}
            <p className="text-sm text-gray-500">
              {book.first_publish_year || "N/A"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

