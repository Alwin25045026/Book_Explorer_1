import { useState } from "react";

function SearchForm({ onSearch }) {
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!category) return;
    onSearch(category.toLowerCase());
    setCategory("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-4 items-center w-full max-w-xl"
    >
      <input
        type="text"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="Enter book category (e.g., Science)"
        className="w-full sm:flex-1 p-3 rounded-md border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 hover:scale-105 transition-transform duration-300"
      >
        Search
      </button>
    </form>
  );
}

export default SearchForm;
