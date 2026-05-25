const ErrorPage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-800 flex items-center justify-center px-6">
            <div className="text-center max-w-xl">
                
                {/* Error Code */}
                <h1 className="text-8xl md:text-9xl font-extrabold text-white drop-shadow-lg">
                    404
                </h1>

                {/* Title */}
                <h2 className="mt-4 text-3xl md:text-4xl font-bold text-white">
                    Oops! Page Not Found
                </h2>

                {/* Description */}
                <p className="mt-4 text-gray-400 text-lg leading-relaxed">
                    The page you are looking for might have been removed,
                    renamed, or is temporarily unavailable.
                </p>

                {/* Buttons */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href="/"
                        className="px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition duration-300 shadow-lg"
                    >
                        Go Home
                    </a>

                    <button
                        onClick={() => window.history.back()}
                        className="px-6 py-3 rounded-2xl border border-gray-600 text-white hover:bg-white hover:text-black transition duration-300"
                    >
                        Go Back
                    </button>
                </div>

                {/* Decorative Glow */}
                <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 opacity-20 blur-3xl rounded-full"></div>
                <div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-500 opacity-20 blur-3xl rounded-full"></div>
            </div>
        </div>
    );
};

export default ErrorPage;