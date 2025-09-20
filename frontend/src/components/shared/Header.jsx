import { FiArrowRight } from "react-icons/fi";

const Header = () => {
    return (
        <header className="bg-white sticky top-0 z-50 shadow-sm font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                {/* Logo */}
                <a href="/" className="flex items-center space-x-2">
                    <img
                        src="https://www.empireblue.in/logo1.png"
                        alt="Imperial Water"
                        className="h-10 w-auto"
                    />
                    
                </a>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-10">
                    {/* Note: group is on the anchor itself so underline shows only for hovered link */}
                    <a
                        href="/"
                        className="relative group text-gray-600 hover:text-[#4284FF] text-lg font-semibold transition-colors"
                    >
                        Home
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#4284FF] group-hover:w-full transition-all duration-300" />
                    </a>

                    <a
                        href="/about"
                        className="relative group text-gray-600 hover:text-[#4284FF] text-lg font-semibold transition-colors"
                    >
                        About Us
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#4284FF] group-hover:w-full transition-all duration-300" />
                    </a>

                    <a
                        href="/services"
                        className="relative group text-gray-600 hover:text-[#4284FF] text-lg font-semibold transition-colors"
                    >
                        Service
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#4284FF] group-hover:w-full transition-all duration-300" />
                    </a>

                    <a
                        href="/contact"
                        className="relative group text-gray-600 hover:text-[#4284FF] text-lg font-semibold transition-colors"
                    >
                        Contact
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#4284FF] group-hover:w-full transition-all duration-300" />
                    </a>
                    <a
                        href="/book-now"
                        className="flex items-center gap-2 bg-[var(--duke-blue)] text-white px-6 py-2 rounded-full text-lg font-semibold shadow-md transition-colors"
                    >
                        Book Now
                        <FiArrowRight className="w-5 h-5"/>
                    </a>
                </nav>

                {/* Mobile Menu Button */}
                <button className="lg:hidden p-2" id="menu-btn">
                    <div className="space-y-1">
                        <span className="block w-6 h-0.5 bg-gray-600"></span>
                        <span className="block w-6 h-0.5 bg-gray-600"></span>
                        <span className="block w-6 h-0.5 bg-gray-600"></span>
                    </div>
                </button>
            </div>

            {/* Mobile Nav */}
            <div className="lg:hidden hidden" id="menu">
                <div className="py-4 space-y-4 text-center">
                    <a
                        href="/"
                        className="block text-gray-600 hover:text-[#4284FF] text-lg font-semibold"
                    >
                        Home
                    </a>
                    <a
                        href="/about"
                        className="block text-gray-600 hover:text-[#4284FF] text-lg font-semibold"
                    >
                        About Us
                    </a>
                    <a
                        href="/services"
                        className="block text-gray-600 hover:text-[#4284FF] text-lg font-semibold"
                    >
                        Service
                    </a>
                    <a
                        href="/contact"
                        className="block text-gray-600 hover:text-[#4284FF] text-lg font-semibold"
                    >
                        Contact
                    </a>
                    <a
                        href="/book-now"
                        className="block w-full bg-blue-700 text-white px-4 py-2 rounded-full text-lg font-semibold hover:bg-blue-800 transition-all"
                    >
                        Book Now
                    </a>
                </div>
            </div>
        </header>
    );
};

export default Header;
