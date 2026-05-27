import { use } from "react";
import { Link } from "react-router";

const booksPromise = fetch('/booksData.json')
    .then(res => res.json());

    console.log('shihab');

const AllBooks = () => {

    const books = use(booksPromise);

    return (
        <div className="my-12 px-4">

            <h2 className="text-3xl font-bold text-center mb-10">
                Books Collection
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

{books.map((book) => (
  <Link
    key={book.bookId}
    to={`/bookDetails/${book.bookId}`}
  >
    <div className="card bg-base-100 shadow-lg hover:shadow-2xl transition-all duration-300 border border-base-200 hover:-translate-y-1">

      {/* Image Section */}
      <figure className="overflow-hidden bg-base-200 flex items-center justify-center p-4">
        <img
          src={book.image}
          alt={book.bookName}
          className="h-72 w-full object-contain transition-transform duration-300 hover:scale-105"
        />
      </figure>

      <div className="card-body space-y-2">

        {/* Title */}
        <h2 className="card-title text-xl font-bold hover:text-primary transition">
          {book.bookName}
        </h2>

        {/* Author */}
        <p className="text-sm text-gray-500">
          By <span className="font-medium">{book.author}</span>
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-2">
          {book.tags.map((tag, index) => (
            <div
              key={index}
              className="badge badge-primary badge-outline"
            >
              #{tag}
            </div>
          ))}
        </div>

        <div className="divider my-1"></div>

        <div className="flex justify-between items-center text-sm">
          <span className="badge badge-ghost">
            {book.category}
          </span>

          <span className="badge badge-secondary font-semibold">
            ⭐ {book.rating}
          </span>
        </div>

      </div>
    </div>
  </Link>
))}

            </div>

        </div>
    );
};

export default AllBooks;