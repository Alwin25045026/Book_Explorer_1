import BookCard from "./BookCard";

function BookList({ books }) {
  if (!books || books.length === 0)
    return (
      <p className="text-gray-700 text-center mt-6 text-lg">
        No books found. Try searching a category.
      </p>
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6 fade-in">
      {books.map((book, index) => (
        <BookCard key={index} book={book} />
      ))}
    </div>
  );
}

export default BookList;
