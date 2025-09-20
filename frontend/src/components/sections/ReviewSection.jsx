const ReviewSection = () => {
  return (
    <section className="py-20 bg-[#f3f9ff] relative overflow-hidden font-sans">
      {/* Decorative background circles */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-32 h-32 bg-blue-200 rounded-full opacity-30 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-blue-300 rounded-full opacity-20 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section header */}
        <div
          className="text-center mb-16"
        //   style={{ opacity: 0, transform: "translateY(16px)" }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-[var(--duke-blue)] mb-4">
            What Our{" "}
            <span className="relative z-10 bg-gradient-to-r from-[#4284FF] to-[#2ECC71] text-transparent bg-clip-text">
              Customers
            </span>{" "}
            Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our valued
            customers have to say about their experience with Newtro-X.
          </p>
        </div>

        {/* Testimonial card */}
        <div className="max-w-5xl mx-auto">
          <div
            className="bg-[#E4E9ED] rounded-3xl p-12 shadow-lg relative"
            // style={{ opacity: 0, transform: "translateY(18px)" }}
          >
            {/* Quote icon */}
            <div className="absolute top-8 right-8 text-blue-100">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-quote"
                aria-hidden="true"
              >
                <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"></path>
                <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"></path>
              </svg>
            </div>

            {/* Prev button */}
            <button className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-300 z-10 border border-gray-100">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-chevron-left w-6 h-6 text-[var(--duke-blue)]"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6"></path>
              </svg>
            </button>

            {/* Next button */}
            <button className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-300 z-10 border border-gray-100">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-chevron-right w-6 h-6 text-[var(--duke-blue)]"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6"></path>
              </svg>
            </button>

            <div className="text-center">
              <div className="flex items-center justify-center mb-6">
                {Array(5)
                  .fill()
                  .map((_, i) => (
                    <svg
                      key={i}
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-star w-6 h-6 fill-yellow-400 text-yellow-400 mx-1"
                      aria-hidden="true"
                    >
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
                    </svg>
                  ))}
              </div>

              <p className="text-xl text-gray-700 mb-8 leading-relaxed italic max-w-3xl mx-auto">
                &quot; Newtro-X water has completely transformed my daily
                routine. The non-expiry feature is a game-changer, and I can
                taste the difference in purity. My clients love it too! &quot;
              </p>

              {/* Author */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-[var(--duke-blue)] rounded-full flex items-center justify-center text-white font-bold text-xl mb-4">
                  PS
                </div>
                <h4 className="text-xl font-semibold text-gray-800 mb-1">
                  Priya Sharma
                </h4>
                <p className="text-gray-600 mb-1">Health Coach</p>
                <p className="text-sm text-gray-500">Mumbai</p>
              </div>
            </div>

            <div className="flex justify-center mt-8 space-x-2">
              <button className="w-3 h-3 rounded-full transition-all duration-300 bg-primary"></button>
              <button className="w-3 h-3 rounded-full transition-all duration-300 bg-[var(--duke-blue)] hover:bg-[var(--duke-blue)]"></button>
              <button className="w-3 h-3 rounded-full transition-all duration-300 bg-gray-300 hover:bg-[var(--duke-blue)]"></button>
              <button className="w-3 h-3 rounded-full transition-all duration-300 bg-gray-300 hover:bg-[var(--duke-blue)]"></button>
              <button className="w-3 h-3 rounded-full transition-all duration-300 bg-gray-300 hover:bg-[var(--duke-blue)]"></button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 text-center">
          <div
            className="inline-flex items-center space-x-8 bg-white rounded-2xl px-8 py-4 shadow-lg"
            // style={{ opacity: 0, transform: "translateY(12px)" }}
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-[var(--duke-blue)]">4.9/5</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
            <div className="w-px h-8 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[var(--duke-blue)]">98%</div>
              <div className="text-sm text-gray-600">Satisfaction Rate</div>
            </div>
            <div className="w-px h-8 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[var(--duke-blue)]">10K+</div>
              <div className="text-sm text-gray-600">Happy Customers</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


export default ReviewSection ;
