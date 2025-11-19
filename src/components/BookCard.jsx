function BookCard({ book }) {
  const coverUrl = book.cover_id
    ? `https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg`
    : "https://via.placeholder.com/150x200?text=No+Cover"; // fallback image

  return (
    <div className="border border-gray-200 p-5 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300 bg-white">
      <img
        src={coverUrl}
        alt={book.title}
        className="w-full h-64 object-cover mb-3 rounded"
      />
      <h2 className="font-bold text-xl text-gray-800 mb-2">{book.title}</h2>
      <p className="text-gray-600 mb-1">
        <span className="font-semibold">Author(s):</span>{" "}
        {book.authors ? book.authors.map((a) => a.name).join(", ") : "Unknown"}
      </p>
      <p className="text-gray-500 text-sm">
        <span className="font-semibold">First Published:</span>{" "}
        {book.first_publish_year || "N/A"}
      </p>
    </div>
  );
}

export default BookCard;
