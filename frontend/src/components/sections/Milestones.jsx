const Milestones = () => {
    return (
        <div className="text-[var(--duke-blue)] py-16 px-4 font-sans">
            <div className="max-w-7xl mx-auto relative">

                {/* Header */}
                <div
                    className="flex items-center mb-12"
                    // style={{ opacity: 0, transform: "translateY(16px)" }}
                >
                    <div className="text-5xl mr-4">🏆</div>
                    <h2 className="text-3xl md:text-5xl font-bold">
                        Our{" "}
                        <span className="relative z-10 bg-gradient-to-r from-[#4284FF] to-[#2ECC71] text-transparent bg-clip-text">
                            Milestone
                        </span>
                    </h2>
                </div>

                {/* Desktop Timeline */}
                <div className="hidden md:block">
                    <div className="flex justify-between mb-24">
                        <div className="w-1/3 invisible"></div>

                        <div className="w-1/3 px-4">
                            <h3 className="text-xl font-bold">
                                <span className="text-[var(--duke-blue)]">Black Plum</span>
                                <span className="text-black"> Premium Segment</span>
                            </h3>
                            <div className="mt-2">
                                <p className="text-sm text-black md:text-base">
                                    Launch of Colin, Dish Wash, Toilet Cleaner, and Floor Cleaner.
                                </p>
                            </div>
                        </div>

                        <div className="w-1/3 px-4">
                            <h3 className="text-xl font-bold">
                                <span className="text-[var(--duke-blue)]">Black Plum</span>
                                <span className="text-black"> Premium Segment</span>
                            </h3>
                            <div className="mt-2">
                                <p className="text-sm md:text-base text-black">
                                    Launch of our premium brand with enhanced minerals and benefits.
                                </p>
                                <p className="text-sm md:text-base text-black">
                                    Premium glass bottle packaging, professional branding.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Timeline Years */}
                    <div className="flex justify-center mb-16 gap-4 sm:gap-6 md:gap-10">
                        {["2026", "2027", "2028", "2029", "2030"].map((year, idx) => (
                            <div
                                key={year}
                                className="relative flex flex-col items-center"
                                // style={{ opacity: 0, transform: "translateY(14px)" }}
                            >
                                <div className="relative flex items-center">
                                    <div className="w-40 h-40 sm:w-40 sm:h-40 flex items-center justify-center rounded-lg text-2xl sm:text-3xl font-bold text-[var(--duke-blue)] overflow-hidden">
                                        <img
                                            alt={`Year ${year}`}
                                            src={`https://www.empireblue.in/${year}.png`}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    {idx < 4 && (
                                        <div className="ml-2 sm:ml-4 flex items-center">
                                            <img
                                                alt="Arrow"
                                                src="https://www.empireblue.in/arrow.png"
                                                className="w-10 h-10 sm:w-12 sm:h-12"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Desktop Bottom Content */}
                    <div className="flex justify-between">
                        <div className="w-1/3 px-4">
                            <h3 className="text-xl font-bold">
                                <span className="text-[var(--duke-blue)]">Newtro-X</span>
                                <span className="text-black"> Project Kickoff</span>
                            </h3>
                            <div className="mt-2">
                                <p className="text-sm md:text-base text-black">
                                    Launch of Newtro-X, our base segment brand.
                                </p>
                                <p className="text-sm md:text-base text-black">
                                    Introducing the world's first non-expiry water bottle.
                                </p>
                            </div>
                        </div>

                        <div className="w-1/3 px-4">
                            <h3 className="text-xl font-bold">
                                <span className="text-[var(--duke-blue)]">Our Vehicle Care</span>
                                <span className="text-black"> Segment Launch</span>
                            </h3>
                            <div className="mt-2">
                                <p className="text-sm md:text-base text-black">
                                    Introduction of DM Water (battery), Coolant, and DEF Water.
                                </p>
                            </div>
                        </div>

                        <div className="w-1/3 px-4">
                            <h3 className="text-xl font-bold">
                                <span className="text-[var(--duke-blue)]">Java-X</span>
                                <span className="text-black"> Major Achievement</span>
                            </h3>
                            <div className="mt-2">
                                <p className="text-sm md:text-base text-black">
                                    Launch of our highest premium segment brand with top enhancements.
                                </p>
                                <p className="text-sm md:text-base text-black">
                                    Super premium glass bottle, elite branding.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Timeline */}
                <div className="md:hidden">
                    {[
                        {
                            year: "2026",
                            title: "Newtro-X Project Kickoff",
                            desc: [
                                "Launch of Newtro-X, our base segment brand.",
                                "Introducing the world's first non-expiry water bottle.",
                            ],
                        },
                        {
                            year: "2027",
                            title: "Our Home Care Product Expansion",
                            desc: ["Launch of Colin, Dish Wash, Toilet Cleaner, and Floor Cleaner."],
                        },
                        {
                            year: "2028",
                            title: "Our Vehicle Care Segment Launch",
                            desc: ["Introduction of DM Water (battery), Coolant, and DEF Water."],
                        },
                        {
                            year: "2029",
                            title: "Black Plum Premium Segment",
                            desc: [
                                "Launch of our premium brand with enhanced minerals and benefits.",
                                "Premium glass bottle packaging, professional branding.",
                            ],
                        },
                        {
                            year: "2030",
                            title: "Java-X Major Achievement",
                            desc: [
                                "Launch of our highest premium segment brand with top enhancements.",
                                "Super premium glass bottle, elite branding.",
                            ],
                        },
                    ].map((item) => (
                        <div
                            key={item.year}
                            className="mb-10 pb-10 border-b border-gray-200 last:border-0"
                        >
                            <div className="flex items-center mb-4">
                                <div className="w-16 h-16 bg-white border-2 border-primary flex items-center justify-center rounded-lg text-lg font-bold text-[var(--duke-blue)] shadow-md mr-4 overflow-hidden">
                                    <img
                                        alt={`Year ${item.year}`}
                                        src={`/${item.year}.png`}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <h3 className="text-lg font-bold">{item.title}</h3>
                            </div>
                            <div className="pl-20">
                                {item.desc.map((line, i) => (
                                    <p key={i} className="text-sm text-black mb-2">
                                        {line}
                                    </p>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Milestones;
