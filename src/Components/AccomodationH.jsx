import { useNavigate } from "react-router-dom";

const AccomodationH = () => {
    const navigate = useNavigate();

    return (
        <>
            <section className="bg-gray-300 py-16 px-6">

                <div className="max-w-7xl mx-auto">

                    {/* Heading */}

                    <h3 className="text-green-500 font-mono text-xl sm:text-2xl animate-[fadeSlide_0.9s_ease-out_1]">
                        Accommodation
                    </h3>

                    <div className="flex flex-col lg:flex-row justify-between lg:items-center mt-4 gap-6">

                        <h2 className="text-3xl sm:text-4xl font-bold text-amber-900 font-(family-name:--font-merriweather) animate-[fadeUp_0.9s_ease-out_1]">
                            Our Wooden Cottages
                        </h2>

                        <button
                            onClick={() => navigate("/rooms")}
                            className="border border-amber-900 text-amber-900 rounded-xl px-6 py-3 font-mono hover:bg-amber-900 hover:text-white duration-300 w-fit"
                        >
                            View All Rooms
                        </button>

                    </div>

                    {/* Cards */}

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">

                        {/* Card 1 */}

                        <div className="relative group overflow-hidden rounded-2xl h-72 sm:h-96">

                            <img
                                src="./assets/wooden_huts.jpg"
                                alt="Premium Wooden Cottage"
                                className="w-full h-full object-cover brightness-75 group-hover:scale-110 duration-500"
                            />

                            <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-8">

                                <h2 className="text-2xl sm:text-3xl font-bold text-white font-(family-name:--font-merriweather)">
                                    Premium Wooden Cottage
                                </h2>

                                <p className="text-white mt-2 text-base sm:text-lg">
                                    Balcony View • AC • Queen Bed
                                </p>

                                <p className="mt-4 text-xl text-green-300 opacity-0 group-hover:opacity-100 duration-300">
                                    From ₹3,500 / night
                                </p>

                            </div>

                        </div>

                        {/* Card 2 */}

                        <div className="relative group overflow-hidden rounded-2xl h-72 sm:h-96">

                            <img
                                src="./assets/pool_side.jpg"
                                alt="Pool Side Hut"
                                className="w-full h-full object-cover brightness-75 group-hover:scale-110 duration-500"
                            />

                            <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-8">

                                <h2 className="text-2xl sm:text-3xl font-bold text-white font-(family-name:--font-merriweather)">
                                    Pool Side Hut
                                </h2>

                                <p className="text-white mt-2 text-base sm:text-lg">
                                    Direct Pool Access • Spacious
                                </p>

                                <p className="mt-4 text-xl text-green-300 opacity-0 group-hover:opacity-100 duration-300">
                                    From ₹4,000 / night
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>
        </>
    );
};

export default AccomodationH;