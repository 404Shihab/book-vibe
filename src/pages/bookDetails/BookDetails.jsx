import { useLoaderData, useParams } from "react-router";

const BookDetails = () => {

    const { id } = useParams();
    const books = useLoaderData();

    const singleBook = books.find(
        book => book.bookId === parseInt(id)
    );

    return (
        <div className="max-w-6xl mx-auto px-4 py-10">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

                {/* Image Section */}
                <div className="bg-base-200 rounded-2xl p-8 flex justify-center items-center">

                    <img
                        src={singleBook.image}
                        alt={singleBook.bookName}
                        className="w-full max-w-[260px] lg:max-w-[320px] object-contain"
                    />

                </div>

                {/* Details Section */}
                <div className="space-y-5">

                    {/* Title */}
                    <div>
                        <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                            {singleBook.bookName}
                        </h1>

                        <p className="text-lg text-gray-500 mt-2">
                            By : {singleBook.author}
                        </p>
                    </div>

                    <div className="divider"></div>

                    {/* Category */}
                    <p className="text-lg">
                        <span className="font-bold">Category :</span>{" "}
                        {singleBook.category}
                    </p>

                    {/* Review */}
                    <div>
                        <p className="font-bold text-lg mb-2">
                            Review :
                        </p>

                        <p className="text-gray-600 leading-8">
                            {singleBook.review}
                        </p>
                    </div>

                    <div className="divider"></div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-3 items-center">

                        <span className="font-bold">
                            Tags :
                        </span>

                        {
                            singleBook.tags.map((tag, index) => (
                                <div
                                    key={index}
                                    className="badge badge-success badge-outline p-4"
                                >
                                    #{tag}
                                </div>
                            ))
                        }

                    </div>

                    {/* Extra Info */}
                    <div className="space-y-3 text-sm sm:text-base">

                        <div className="flex justify-between border-b border-base-300 pb-2">
                            <span className="text-gray-500">
                                Number of Pages:
                            </span>

                            <span className="font-semibold">
                                {singleBook.totalPages}
                            </span>
                        </div>

                        <div className="flex justify-between border-b border-base-300 pb-2">
                            <span className="text-gray-500">
                                Publisher:
                            </span>

                            <span className="font-semibold">
                                {singleBook.publisher}
                            </span>
                        </div>

                        <div className="flex justify-between border-b border-base-300 pb-2">
                            <span className="text-gray-500">
                                Year of Publishing:
                            </span>

                            <span className="font-semibold">
                                {singleBook.yearOfPublishing}
                            </span>
                        </div>

                        <div className="flex justify-between border-b border-base-300 pb-2">
                            <span className="text-gray-500">
                                Rating:
                            </span>

                            <span className="font-semibold">
                                ⭐ {singleBook.rating}
                            </span>
                        </div>

                    </div>

                    
                    <div className="flex flex-wrap gap-4 pt-4">

                        <button className="btn btn-outline btn-primary">
                           Mark as Read
                        </button>

                        <button className="btn btn-secondary">
                           Add to Wishlist
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default BookDetails;