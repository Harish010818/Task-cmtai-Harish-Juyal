import React from "react";

const SituationSection = () => {
    return (
        <section className="py-21 relative z-10 -mt-2 font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div
                    className="bg-[#E4E9ED] rounded-3xl shadow-xl p-6 sm:p-10 border-2 border-white relative"
                //   style={{ opacity: 0, transform: "translateY(24px)" }}
                >
                    {/* Main Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 xl:gap-32 items-center">
                        {/* Left Section */}
                        <div
                            className="w-full max-w-sm lg:max-w-md mx-auto lg:mx-0 text-center lg:text-left relative z-20 mb-8 lg:mb-0"
                        //  style={{ opacity: 0, transform: "translateY(12px)" }}
                        >
                            <div>
                                <h3 className="text-2xl md:text-3xl font-bold text-[var(--duke-blue)] mb-4">
                                    Current Situation
                                </h3>
                                <p className="text-gray-800 text-base md:text-lg sm:text-lg mb-3 leading-relaxed">
                                    Approximately 2.2 billion people do not have access to safe
                                    drinking water and 3.5 billion people do not have access to
                                    clean drinking water. This problem is increasing due to the
                                    rapidly increasing population. Poor water management has
                                    further aggravated the crisis.
                                </p>
                                <p className="text-gray-800 text-base md:text-lg sm:text-lg leading-relaxed">
                                    The top countries facing severe water crisis include Lebanon,
                                    Pakistan, Afghanistan, Syria, Yemen, and Ethiopia.
                                </p>
                            </div>
                        </div>

                        {/* Right Section */}
                        <div
                            className="w-full max-w-sm lg:max-w-md mx-auto lg:mx-0 text-center lg:text-right relative z-20"
                        //   style={{ opacity: 0, transform: "translateY(12px)" }}
                        >
                            <div>
                                <h3 className="text-2xl md:text-3xl font-bold text-[var(--duke-blue)] mb-4">
                                    Health Impact of <br /> contaminated water
                                </h3>
                                <p className="text-gray-800 text-base md:text-lg sm:text-lg mb-3 leading-relaxed">
                                    Every 33 seconds a person dies from heart disease across the
                                    worldwide and around 26,300 people die from cancer every day.
                                </p>
                                <p className="text-gray-800 text-base md:text-lg sm:text-lg  leading-relaxed">
                                    Contaminated water releases harmful bacteria and micro
                                    plastics which is lead to health problems like cancer and also
                                    cause high blood pressure and heart problems.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Big Droplet (Desktop) */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 opacity-70 hidden lg:block">
                        <div className="relative w-[180px] h-[180px] xl:w-[240px] xl:h-[240px]">
                            <div className="absolute inset-0 bg-blue-400/20 rounded-full animate-pulse"></div>
                            <img
                                alt="Water Droplet"
                                loading="lazy"
                                decoding="async"
                                className="object-contain opacity-80 absolute w-full h-full animate-float "
                                src="https://www.empireblue.in/_next/image?url=%2Fwater-droplet.png&w=1920&q=75"
                            />
                        </div>
                    </div>


                    {/* Small Droplet (Mobile) */}
                    <div className="lg:hidden absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10 opacity-70">
                        <div className="relative w-[60px] h-[60px] md:w-[80px] md:h-[80px]">
                            <div className="absolute inset-0 bg-blue-400/20 rounded-full animate-pulse"></div>
                            <img
                                alt="Water Droplet"
                                loading="lazy"
                                decoding="async"
                                className="object-contain opacity-80 absolute w-full h-full animate-float "
                                src="https://www.empireblue.in/_next/image?url=%2Fwater-droplet.png&w=1920&q=75"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SituationSection;
