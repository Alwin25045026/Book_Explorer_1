import { useState, useEffect } from "react";
import axios from "axios";
import SearchForm from "./components/SearchForm";
import BookList from "./components/BookList";

function App() {
  const [category, setCategory] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = (searchTerm) => {
    setCategory(searchTerm);
  };

  useEffect(() => {
    if (!category) return;

    const fetchBooks = async () => {
      setLoading(true);
      setError("");
      setBooks([]);

      try {
        const response = await axios.get(
          `https://openlibrary.org/subjects/${category}.json`
        );
        setBooks(response.data.works || []);
      } catch (err) {
        setError("Failed to fetch books. Please try again!");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [category]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-md sticky top-0 z-50">
        <div className="text-2xl font-bold text-blue-600">Book Explorer</div>
        <div className="space-x-6">
          <button className="hover:text-blue-600 transition">Contact</button>
          <button className="hover:text-blue-600 transition">Login</button>
          <button className="hover:text-blue-600 transition">Cart</button>
        </div>
      </nav>

      {/* Moving Text / Marquee */}
      <div className="bg-blue-100 py-2 overflow-hidden">
        <p className="animate-marquee whitespace-nowrap text-center text-blue-700 font-semibold">
          Welcome to Book Explorer — Where learning meets reading!
        </p>
      </div>

      {/* Hero Section */}
      <header className="flex flex-col items-center justify-center py-20 bg-[url('https://images.unsplash.com/photo-1588580000645-4562a6d2c839?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center text-white">
        <h1 className="text-5xl font-bold mb-6 text-center drop-shadow-lg">
          Book Explorer
        </h1>
        <SearchForm onSearch={handleSearch} />
      </header>

      {/* Loading & Error */}
      <main className="flex-1 px-6 py-10">
        {loading && (
          <div className="flex justify-center">
            <div className="loader border-t-4 border-blue-500 border-solid rounded-full w-12 h-12 animate-spin"></div>
          </div>
        )}
        {error && <p className="text-red-500 text-center">{error}</p>}

        {!loading && !error && <BookList books={books} />}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-200 py-6 mt-auto">
        <div className="text-center">
          &copy; {new Date().getFullYear()} Book Explorer. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;
