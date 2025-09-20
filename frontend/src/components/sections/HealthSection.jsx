const HealthSection = () => {
    return (
        <div className="max-w-full mx-auto py-12 px-8 relative mt-12 font-sans">
            <div
                className="max-w-7xl mx-auto bg-[#E4E9ED] shadow-lg rounded-3xl py-16 md:py-24 p-6"
            // style={{ opacity: 0, transform: "translateY(24px)" }}
            >
                {/* Top SVG Wave */}
                <div className="absolute -top-8 left-0 right-0 w-full z-25">
                    <svg
                        className="w-full h-[140px] sm:h-[280px] transform scale-y-[-1] mt-12 sm:mt-0"
                        viewBox="0 0 1440 480"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        preserveAspectRatio="none"
                    >
                        <path
                            d="M0,0  C320,320 1120,320 1440,0"
                            stroke="#fff"
                            strokeWidth="16"
                            fill="none"
                        />
                        <path
                            d="M0,0  C320,320 1120,320 1440,0  L1440,480 L0,480 Z"
                            fill="#D7E0E7"
                            filter="drop-shadow(0px -5px 10px rgba(0, 84, 231, 0.1))"
                        />
                    </svg>
                </div>

                {/* Header */}
                <div className="mb-12">
                    <h2
                        className="text-center text-3xl md:text-5xl font-bold text-[var(--duke-blue)] mt-5"
                    // style={{ opacity: 0, transform: "translateY(12px)" }}
                    >
                        <span>Health </span>
                        <span className="relative z-10 bg-gradient-to-r from-[#4284FF] to-[#2ECC71] text-transparent bg-clip-text">
                            Benefits
                        </span>
                    </h2>
                    <p
                        className="text-center mt-4 text-lg md:text-2xl font-semibold text-black bg-clip-text"
                    // style={{ opacity: 0, transform: "translateY(10px)" }}
                    >
                        Discover the key nutrients and their powerful effects on your health
                    </p>
                </div>

                {/* Mobile Layout */}
                <div className="max-w-7xl mx-auto mb-0 md:mb-42">
                    <div className="block lg:hidden">
                        <div className="flex justify-center mb-8">
                            <div className="relative w-[350px] h-[350px]">
                                {/* Mobile Ring */}

                                {/* Outer Gradient Ring */}
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64  rounded-full bg-gradient-to-br from-[#f8fafc] to-[#e2e8f0] shadow-[inset_1px_1px_3px_rgba(0,0,0,0.05),6px_8px_10px_rgba(0,0,0,0.12)] flex items-center justify-center">

                                    {/* Middle Circle */}
                                    <div className="absolute w-44 h-44  rounded-full bg-gradient-to-br from-[#dfe1e3] to-[#b7b8bb] shadow-[inset_2px_2px_6px_rgba(0,0,0,0.07),6px_10px_12px_rgba(0,0,0,0.18)] flex items-center justify-center">

                                        {/* Inner Circle */}
                                        <div className="absolute w-30 h-30 rounded-full bg-white shadow-[inset_4px_4px_12px_rgba(0,0,0,0.15),inset_-4px_-4px_12px_rgba(255,255,255,0.9),8px_8px_24px_rgba(0,0,0,0.2),-8px_-4px_24px_rgba(255,255,255,0.8)] flex items-center justify-center">

                                            {/* Image */}
                                            <div className="w-20 h-20 md:w-24 md:h-24">
                                                <img
                                                    alt="Lung Illustration"
                                                    src="https://www.empireblue.in/_next/image?url=%2Flungs.png&w=384&q=75"
                                                    className="w-full h-full"
                                                />
                                            </div>

                                        </div>
                                    </div>
                                </div>

                                {/* Orbiting Icons */}
                                <div className="absolute inset-0">
                                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-14 h-14 rounded-full flex">
                                        <img alt="Anthoxanthin" src="https://www.empireblue.in/_next/image?url=%2Fcapsule.png&w=128&q=75" />
                                    </div>
                                    <div className="absolute top-1/2 -right-3 transform -translate-y-1/2 w-14 h-14 rounded-full flex">
                                        <img alt="Chlorophyll" src="https://www.empireblue.in/_next/image?url=%2Fleaf.png&w=128&q=75" />
                                    </div>
                                    <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-14 h-14 rounded-full flex">
                                        <img alt="Lycopene" src="https://www.empireblue.in/_next/image?url=%2Fheart.png&w=128&q=75" />
                                    </div>
                                    <div className="absolute top-1/2 -left-4 transform -translate-y-1/2 w-14 h-14 rounded-full flex">
                                        <img alt="Carotenoids" src="https://www.empireblue.in/_next/image?url=%2Fvitamin.png&w=128&q=75" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Mobile Cards Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            <div
                                className="w-full rounded-md p-4"
                            // style={{ opacity: 0, transform: "translateY(12px)" }}
                            >
                                <h3 className="font-bold text-base mb-2 text-[var(--duke-blue)] bg-clip-text">
                                    Anthoxanthin
                                </h3>
                                <div className="text-[13px] bg-gradient-to-r from-blue-700 to-purple-900 text-transparent bg-clip-text font-semibold mb-1">
                                    Healthy Bone
                                </div>
                                <p className="text-xs text-black leading-relaxed">
                                    Antioxidant properties beneficial for cancer treatment and
                                    heart health. Improves blood flow and reduces oxidative stress.
                                </p>
                            </div>

                            <div
                                className="w-full rounded-md p-4"
                            // style={{ opacity: 0, transform: "translateY(12px)" }}
                            >
                                <h3 className="font-bold text-base mb-2 text-[var(--duke-blue)] bg-clip-text">
                                    Chlorophyll
                                </h3>
                                <div className="text-[13px] bg-gradient-to-r from-blue-700 to-purple-900 text-transparent bg-clip-text font-semibold mb-1">
                                    Healthy Lungs
                                </div>
                                <p className="text-xs text-black leading-relaxed">
                                    Strengthens the immune system and helps block cancer-causing
                                    chemicals. Aids in weight loss and lowers cholesterol levels.
                                </p>
                            </div>

                            <div
                                className="w-full rounded-md p-4"
                            // style={{ opacity: 0, transform: "translateY(12px)" }}
                            >
                                <h3 className="font-bold text-base mb-2 text-[var(--duke-blue)] bg-clip-text">
                                    Lycopene
                                </h3>
                                <div className="text-[13px] bg-gradient-to-r from-blue-700 to-purple-900 text-transparent bg-clip-text font-semibold mb-1">
                                    Healthy Heart
                                </div>
                                <p className="text-xs text-black leading-relaxed">
                                    Powerful antioxidant that reduces oxidative damage and
                                    inflammation. Protects against various cancers and supports
                                    heart health.
                                </p>
                            </div>

                            <div
                                className="w-full rounded-md p-4"
                            // style={{ opacity: 0, transform: "translateY(12px)" }}
                            >
                                <h3 className="font-bold text-base mb-2 text-[var(--duke-blue)] bg-clip-text">
                                    Carotenoids
                                </h3>
                                <div className="text-[13px] bg-gradient-to-r from-blue-700 to-purple-900 text-transparent bg-clip-text font-semibold mb-1">
                                    Immunity Booster
                                </div>
                                <p className="text-xs text-black leading-relaxed">
                                    Essential for vitamin A production supporting immune health.
                                    Reduces inflammation and promotes eye health while aiding hair
                                    growth.
                                </p>
                            </div>

                            <div
                                className="w-full rounded-md p-4"
                            // style={{ opacity: 0, transform: "translateY(12px)" }}
                            >
                                <h3 className="font-bold text-base mb-2 text-[var(--duke-blue)] bg-clip-text">
                                    Anthocyanin
                                </h3>
                                <div className="text-[13px] bg-gradient-to-r from-blue-700 to-purple-900 text-transparent bg-clip-text font-semibold mb-1">
                                    Healthy Brains
                                </div>
                                <p className="text-xs text-black leading-relaxed">
                                    Lowers blood pressure and reduces the risk of heart disease.
                                    Protects brain function and may slow cancer growth.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Desktop Layout */}
                    <div className="hidden lg:block">
                        <div className="relative flex justify-center items-center">
                            <div className="relative w-[550px] h-[550px]">
                                {/* Mobile Ring */}

                                {/* Outer Gradient Ring */}
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-112 h-112  rounded-full bg-gradient-to-br from-[#f8fafc] to-[#e2e8f0] shadow-[inset_1px_1px_3px_rgba(0,0,0,0.05),6px_8px_10px_rgba(0,0,0,0.12)] flex items-center justify-center">

                                    {/* Middle Circle */}
                                    <div className="absolute w-75 h-75  rounded-full bg-gradient-to-br from-[#dfe1e3] to-[#b7b8bb] shadow-[inset_2px_2px_6px_rgba(0,0,0,0.07),6px_10px_12px_rgba(0,0,0,0.18)] flex items-center justify-center">

                                        {/* Inner Circle */}
                                        <div className="absolute w-48 h-48 rounded-full bg-white shadow-[inset_4px_4px_12px_rgba(0,0,0,0.15),inset_-4px_-4px_12px_rgba(255,255,255,0.9),8px_8px_24px_rgba(0,0,0,0.2),-8px_-4px_24px_rgba(255,255,255,0.8)] flex items-center justify-center">

                                            {/* Image */}
                                            <div className="w-30 h-30">
                                                <img
                                                    alt="Lung Illustration"
                                                    src="https://www.empireblue.in/_next/image?url=%2Flungs.png&w=384&q=75"
                                                    className="w-full h-full"
                                                />
                                            </div>

                                        </div>
                                    </div>
                                </div>

                                {/* Orbiting Icons */}
                                <div className="absolute inset-0">
                                    <div className="absolute top-12 left-2 w-20 h-20 rounded-full flex items-center justify-center">
                                        <img alt="Anthoxanthin" src="https://www.empireblue.in/_next/image?url=%2Fcapsule.png&w=256&q=75" />
                                    </div>
                                    <div className="absolute top-12 right-2 w-20 h-20 rounded-full flex items-center justify-center">
                                        <img alt="Chlorophyll" src="https://www.empireblue.in/_next/image?url=%2Fleaf.png&w=256&q=75" />
                                    </div>
                                    <div className="absolute bottom-28 -right-2 w-20 h-20 rounded-full flex items-center justify-center">
                                        <img alt="Lycopene" src="https://www.empireblue.in/_next/image?url=%2Fheart.png&w=256&q=75" />
                                    </div>
                                    <div className="absolute bottom-28 -left-2 w-20 h-20 rounded-full flex items-center justify-center">
                                        <img alt="Carotenoids" src="https://www.empireblue.in/_next/image?url=%2Fvitamin.png&w=256&q=75" />
                                    </div>
                                    <div class="absolute -bottom-12 left-1/2 transform -translate-x-1/2 translate-y-0 w-20 h-20 flex items-center justify-center">
                                        <img alt="Anthocyanin" src="https://www.empireblue.in/_next/image?url=%2Fbrain.png&w=256&q=75" />
                                    </div>
                                </div>
                            </div>

                            <div className="absolute w-full h-full">
                                {/* Anthoxanthin */}
                                <div className="absolute top-8 left-8 w-80 rounded-md p-5">
                                    <h3 className="font-bold text-2xl text-[var(--duke-blue)] bg-clip-text mb-2">
                                        Anthoxanthin
                                    </h3>
                                    <div className="text-[15px] bg-gradient-to-r from-blue-700 to-purple-900 text-transparent bg-clip-text font-bold mb-1">
                                        Healthy Bone
                                    </div>
                                    <p className="text-sm text-gray-800 leading-relaxed">
                                        Antioxidant properties beneficial for cancer treatment and heart
                                        health. Improves blood flow and reduces oxidative stress.
                                    </p>
                                </div>

                                {/* Chlorophyll */}
                                <div className="absolute top-8 right-8 w-80 rounded-md p-5">
                                    <h3 className="font-bold text-2xl text-[var(--duke-blue)] bg-clip-text mb-2">
                                        Chlorophyll
                                    </h3>
                                    <div className="text-[15px] bg-gradient-to-r from-blue-700 to-purple-900 text-transparent bg-clip-text font-bold mb-1">
                                        Healthy Lungs
                                    </div>
                                    <p className="text-sm text-gray-800 leading-relaxed">
                                        Strengthens the immune system and helps block cancer-causing
                                        chemicals. Aids in weight loss and lowers cholesterol levels.
                                    </p>
                                </div>

                                {/* Lycopene */}
                                <div className="absolute bottom-8 right-8 w-80 rounded-md p-5">
                                    <h3 className="font-bold text-2xl text-[var(--duke-blue)] bg-clip-text mb-2">
                                        Lycopene
                                    </h3>
                                    <div className="text-[15px] bg-gradient-to-r from-blue-700 to-purple-900 text-transparent bg-clip-text font-bold mb-1">
                                        Healthy Heart
                                    </div>
                                    <p className="text-sm text-gray-800 leading-relaxed">
                                        Powerful antioxidant that reduces oxidative damage and inflammation.
                                        Protects against various cancers and supports heart health.
                                    </p>
                                </div>

                                {/* Carotenoids */}
                                <div className="absolute bottom-8 left-8 w-80 rounded-md p-5">
                                    <h3 className="font-bold text-2xl text-[var(--duke-blue)] bg-clip-text mb-2">
                                        Carotenoids
                                    </h3>
                                    <div className="text-[15px] bg-gradient-to-r from-blue-700 to-purple-900 text-transparent bg-clip-text font-bold mb-1">
                                        Immunity Booster
                                    </div>
                                    <p className="text-sm text-gray-800 leading-relaxed">
                                        Essential for vitamin A production supporting immune health. Reduces
                                        inflammation and promotes eye health while aiding hair growth.
                                    </p>
                                </div>

                                {/* Anthocyanin */}
                                <div className="absolute -bottom-24 left-1/2 transform -translate-x-1/2 translate-y-24 w-80 rounded-md p-5">
                                    <h3 className="font-bold text-2xl text-[var(--duke-blue)] bg-clip-text mb-2">
                                        Anthocyanin
                                    </h3>
                                    <div className="text-[15px] bg-gradient-to-r from-blue-700 to-purple-900 text-transparent bg-clip-text font-bold mb-1">
                                        Healthy Brains
                                    </div>
                                    <p className="text-sm text-gray-800 leading-relaxed">
                                        Lowers blood pressure and reduces the risk of heart disease. Protects
                                        brain function and may slow cancer growth.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="py-16 px-4">
                <h1 className="text-center text-3xl md:text-5xl font-bold text-[var(--duke-blue)] mt-5 mb-12" >
                    Competitive <span className="relative z-10 bg-gradient-to-r from-[#4284FF] to-[#2ECC71] text-transparent bg-clip-text">Advantage</span> Beyond The Ordinary
                </h1>


                 {/* above sections      */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8" >
                    <div className="flex flex-col items-center text-center p-4">
                        <img
                            src="https://www.empireblue.in/_next/image?url=%2Fearth.png&w=256&q=75"
                            alt="world"
                            width={80}
                            height={80}
                        />
                        <h2 className="text-xl font-bold mb-2 text-[var(--duke-blue)]">World's first non-expiry water</h2>
                        <p className="text-black text-sm">Our revolutionary water that never expires, ensuring unmatched quality and freshness for decades, making it a unique choice in the modern world today.</p>
                    </div>

                    <div className="flex flex-col items-center text-center p-4">
                        <img
                            src="https://www.empireblue.in/_next/image?url=%2Fheart.png&w=256&q=75"
                            alt="health benefits"
                            width={80}
                            height={80}
                        />
                        <h2 className="text-xl font-bold mb-2 text-[var(--duke-blue)]">Health benefits</h2>
                        <p className="text-black text-sm">Unique water formulation helps prevent major health risks such as cancer and heart attacks while boosting the immune system for long-term vitality and daily wellness.</p>
                    </div>

                    <div className="flex flex-col items-center text-center p-4">
                        <img
                            src="https://www.empireblue.in/_next/image?url=%2Fstar1.png&w=256&q=75"
                            alt="Premium mineral enrichment"
                            width={80}
                            height={80}
                        />
                        <h2 className="text-xl font-bold mb-2 text-[var(--duke-blue)]">Premium mineral enrichment</h2>
                        <p className="text-black text-sm">Infused with essential minerals Newtro-X provides superior nourishment compared to regular bottled water, promoting overall health and energy all day long every day.</p>
                    </div>
                </div>

                 {/* devider */}
                <div className="hidden md:flex flex-row justify-center items-center gap-2">
                    <div className="h-10 w-10 flex-shrink-0 bg-white rounded-full flex justify-center items-center border-2 border-[var(--duke-blue)]" >
                        <span className="text-[var(--duke-blue)] font-semibold">1</span>
                    </div>
                    <div className="h-1 w-48 bg-[var(--duke-blue)] rounded-full" ></div>

                    <div className="h-10 w-10 flex-shrink-0 bg-white rounded-full flex justify-center items-center border-2 border-[var(--duke-blue)]" >
                        <span className="text-[var(--duke-blue)] font-semibold">2</span>
                    </div>
                    <div className="h-1 w-48 bg-[var(--duke-blue)] rounded-full" ></div>

                    <div className="h-10 w-10 flex-shrink-0 bg-white rounded-full flex justify-center items-center border-2 border-[var(--duke-blue)]" >
                        <span className="text-[var(--duke-blue)] font-semibold">3</span>
                    </div>
                    <div className="h-1 w-48 bg-[var(--duke-blue)] rounded-full" ></div>

                    <div className="h-10 w-10 flex-shrink-0 bg-white rounded-full flex justify-center items-center border-2 border-[var(--duke-blue)]" >
                        <span className="text-[var(--duke-blue)] font-semibold">4</span>
                    </div>
                    <div className="h-1 w-48 bg-[var(--duke-blue)] rounded-full" ></div>

                    <div className="h-10 w-10 flex-shrink-0 bg-white rounded-full flex justify-center items-center border-2 border-[var(--duke-blue)]" >
                        <span className="text-[var(--duke-blue)] font-semibold">5</span>
                    </div>
                    <div className="h-1 w-48 bg-[var(--duke-blue)] rounded-full" ></div>

                    <div className="h-10 w-10 flex-shrink-0 bg-white rounded-full flex justify-center items-center border-2 border-[var(--duke-blue)]" >
                        <span className="text-[var(--duke-blue)] font-semibold">6</span>
                    </div>
                </div>

                 {/* below section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8" >
                    <div className="flex flex-col items-center text-center p-4">
                        <img
                            src="https://www.empireblue.in/_next/image?url=%2Fright1.png&w=256&q=75"
                            alt="Bacteria free"
                            width={80}
                            height={80}
                        />
                        <h2 className="text-xl font-bold mb-2 text-[var(--duke-blue)]">Bacteria free</h2>
                        <p className="text-black text-sm">Ensure that never release microplastic or harmful bacteria, keeping the water clean and perfectly safe for everyone, anywhere, with consistent purity at every single sip.</p>
                    </div>
                    <div className="flex flex-col items-center text-center p-4">
                        <img
                            src="https://www.empireblue.in/_next/image?url=%2Fsetting1.png&w=256&q=75"
                            alt="Technology"
                            width={80}
                            height={80}
                        />
                        <h2 className="text-xl font-bold mb-2 text-[var(--duke-blue)]">Technology</h2>
                        <p className="text-black text-sm">Utilization of cutting edge - ultra purification and preservation methods to maintain water qualities, offering unmatched performance and innovation in safe hydration.</p>
                    </div>
                    <div className="flex flex-col items-center text-center p-4">
                        <img
                            src="https://www.empireblue.in/_next/image?url=%2Fbeaker1.png&w=256&q=75"
                            alt="Preservation"
                            width={80}
                            height={80}
                        />
                        <h2 className="text-xl font-bold mb-2 text-[var(--duke-blue)]">Preservation</h2>
                        <p className="text-black text-sm">With no expiry date consumers can store the product indefinitely without the risk of contamination or quality degradation reducing frequent repurcesing cost.</p>
                    </div>
                </div>


            </div>
        </div>
    )
}

export default HealthSection;