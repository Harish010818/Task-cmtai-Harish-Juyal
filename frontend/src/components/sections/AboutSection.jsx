import { FiArrowRight } from "react-icons/fi";

const AboutSection = () => {
    return (
        <section className="py-16 font-sans">
            <div className="max-w-7xl mx-auto ">
                <div className="flex flex-col md:flex-row items-center px-4">

                    {/* Left Content */}
                    <div className="md:w-3/5 p-8 lg:px-16">
                        <h2 className="text-5xl font-bold mb-8 text-[var(--duke-blue)]">
                            About{" "}
                            <span className="bg-gradient-to-r from-[#4284FF] to-[#2ECC71] bg-clip-text text-transparent">
                                Us
                            </span>
                        </h2>
                        <p className="text-gray-800 text-lg md:text-xl mb-6 leading-relaxed">
                            Empire Blue Pvt. Ltd. Established July 2025 Based on Chhindwara,
                            Madhya Pradesh is a pioneering company in the bottled water
                            industry recognized as the world&apos;s first manufacturer of
                            non-expiry bacteria free water bottles.
                        </p>
                        <p className="text-gray-800 text-lg md:text-xl mb-6 leading-relaxed">
                            Our mission is to revolutionize the way people consume water by
                            ensuring purity, longevity, and health benefits in every drop.
                        </p>
                        <button className="bg-[var(--duke-blue)] hover:bg-blue-800 text-white px-8 py-3 rounded-full text-lg font-medium mt-6 flex items-center gap-2 transition-all duration-300 hover:scale-105">
                            <span>Learn More</span>
                            <FiArrowRight className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Right Image */}
                    <div className="md:w-[450px] w-full h-[450px] relative shadow-xl border-8 border-white rounded-3xl overflow-hidden">
                        <img
                            src="https://www.empireblue.in/about.jpeg"
                            alt="Empire Blue Headquarters"
                            className="w-full h-full object-cover rounded-2xl"
                        />
                    </div>

                </div>
            </div>
      </section>
    );
}

export default AboutSection;