const  BookNow = () => {
  return (
      <div className="py-16 px-4 font-sans">
        <div
          className="max-w-6xl mx-auto bg-[#f3f9ff] rounded-3xl shadow-lg p-6 md:p-12 relative"
        //   style={{ opacity: 0, transform: "translateY(24px)" }}
        >

          <div className="absolute top-4 left-4 md:top-8 md:left-8">
            <div className="flex gap-1 md:gap-1.5">
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-red-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-green-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-blue-500"></div>
            </div>
            <div className="flex gap-1 md:gap-1.5 ml-2 md:ml-4 mt-1 md:mt-2">
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-red-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-green-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-blue-500"></div>
            </div>
            <div className="flex gap-1 md:gap-1.5 ml-4 md:ml-8 mt-1 md:mt-2">
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-red-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-green-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-blue-500"></div>
            </div>
          </div>

          <div className="absolute top-4 right-4 md:top-8 md:right-8">
            <div className="flex gap-1 md:gap-1.5">
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-red-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-green-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-blue-500"></div>
            </div>
            <div className="flex gap-1 md:gap-1.5 ml-2 md:ml-4 mt-1 md:mt-2">
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-red-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-green-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-blue-500"></div>
            </div>
            <div className="flex gap-1 md:gap-1.5 ml-4 md:ml-8 mt-1 md:mt-2">
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-red-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-green-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-blue-500"></div>
            </div>
          </div>

          <div className="text-center mb-6">
            <h2
              className="text-3xl md:text-5xl font-bold mb-4 mt-6 md:mt-0"
            //   style={{ opacity: 0, transform: "translateY(16px)" }}
            >
              <span className="text-[var(--duke-blue)]">Take the </span>
              <span className="relative z-10 bg-gradient-to-r from-[#4284FF] to-[#2ECC71] text-transparent bg-clip-text">
                Next Step
              </span>
            </h2>
            <h3
              className="text-2xl md:text-4xl font-bold text-gray-800 mb-6"
              style={{ opacity: 0, transform: "translateY(12px)" }}
            >
              Towards Better Health
            </h3>
            <p
              className="text-gray-500 text-base max-w-2xl mx-auto mb-10"
            //   style={{ opacity: 0, transform: "translateY(10px)" }}
            >
              Empire Blue Operates in the growing health and wellness market
              health conscious individuals seeking natural solutions for disease
              prevention and immune support with increasing awareness of health
              risks like cancer and heart disease demand for mineral based
              supplements in mineral water. Ready to experience our exceptional
              innovative water? Book your first can today and discover how we
              can help you live your healthiest life.
            </p>
            <a href="/book-now">
              <div className="inline-block bg-[var(--duke-blue)] text-white font-bold py-3 px-8 md:py-4 md:px-10 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                Book Now
              </div>
            </a>
          </div>

          <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8">
            <div className="flex gap-1 md:gap-1.5">
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-red-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-green-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-blue-500"></div>
            </div>
            <div className="flex gap-1 md:gap-1.5 ml-2 md:ml-4 mt-1 md:mt-2">
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-red-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-green-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-blue-500"></div>
            </div>
            <div className="flex gap-1 md:gap-1.5 ml-4 md:ml-8 mt-1 md:mt-2">
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-red-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-green-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-blue-500"></div>
            </div>
          </div>

          <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8">
            <div className="flex gap-1 md:gap-1.5">
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-red-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-green-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-blue-500"></div>
            </div>
            <div className="flex gap-1 md:gap-1.5 ml-2 md:ml-4 mt-1 md:mt-2">
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-red-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-green-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-blue-500"></div>
            </div>
            <div className="flex gap-1 md:gap-1.5 ml-4 md:ml-8 mt-1 md:mt-2">
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-red-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-green-500"></div>
              <div className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-blue-500"></div>
            </div>
          </div>
        </div>
      </div>
  );
}

export default BookNow;
