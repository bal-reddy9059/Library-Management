export default function BookCard({ book, onBorrow, onReturn, onDelete }) {
  return (
    <div className="border rounded-lg shadow p-4 flex flex-col">
      <h2 className="font-bold text-lg">{book.title}</h2>
      <p className="text-gray-600">{book.author}</p>
      <p className="text-sm text-gray-500">ISBN: {book.isbn}</p>
      <p className={`mt-2 ${book.available ? "text-green-600" : "text-red-600"}`}>
        {book.available ? "Available" : "Borrowed"}
      </p>
      <div className="mt-3 flex gap-2">
        {book.available ? (
          <button
            onClick={() => onBorrow(book)}
            className="bg-green-500 text-white px-3 py-1 rounded"
          >
            Borrow
          </button>
        ) : (
          <button
            onClick={() => onReturn(book)}
            className="bg-yellow-500 text-white px-3 py-1 rounded"
          >
            Return
          </button>
        )}
        <button
          onClick={() => onDelete(book.id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
