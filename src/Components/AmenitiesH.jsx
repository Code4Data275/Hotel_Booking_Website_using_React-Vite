import tree from "../assets/tree.png";
import pool from "../assets/pool.png";
import wifi from "../assets/wi-fi.png";
import coffee from "../assets/coffee.png";
const AmenitiesH = () => {
    return (
        <>
            <section className="bg-white py-16 px-6">

                <div className="text-center">
                    <h3 className="text-green-500 text-xl sm:text-2xl font-mono animate-[fadeUp_0.9s_ease-out_1]">
                        Amenities
                    </h3>

                    <h2 className="font-(family-name:--font-merriweather) text-3xl sm:text-4xl font-bold text-amber-900 mt-3 animate-[fadeSlide_0.9s_ease-out_1]">
                        Why Stay with Us?
                    </h2>
                </div>

                <div className="max-w-7xl mx-auto mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                    {/* Card 1 */}
                    <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 duration-300">

                        <img
                            src= {tree}
                            alt="Tree"
                            className="w-24 h-24 mx-auto p-4 bg-gray-300 rounded-full hover:bg-amber-900 duration-300"
                        />

                        <h3 className="mt-6 text-2xl font-bold text-amber-900 font-(family-name:--font-merriweather)">
                            Lush Gardens
                        </h3>

                        <p className="mt-4 text-gray-500 font-mono">
                            Walk through calming green pathways.
                        </p>

                    </div>

                    {/* Card 2 */}
                    <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 duration-300">

                        <img
                            src={pool}
                            alt="Pool"
                            className="w-24 h-24 mx-auto p-4 bg-gray-300 rounded-full hover:bg-amber-900 duration-300"
                        />

                        <h3 className="mt-6 text-2xl font-bold text-amber-900 font-(family-name:--font-merriweather)">
                            Swimming Pool
                        </h3>

                        <p className="mt-4 text-gray-500 font-mono">
                            Refresh yourself in our crystal clear pool.
                        </p>

                    </div>

                    {/* Card 3 */}
                    <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 duration-300">

                        <img
                            src={wifi}
                            alt="WiFi"
                            className="w-24 h-24 mx-auto p-4 bg-gray-300 rounded-full hover:bg-amber-900 duration-300"
                        />

                        <h3 className="mt-6 text-2xl font-bold text-amber-900 font-(family-name:--font-merriweather)">
                            Free WiFi
                        </h3>

                        <p className="mt-4 text-gray-500 font-mono">
                            Stay connected even in paradise.
                        </p>

                    </div>

                    {/* Card 4 */}
                    <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 duration-300">

                        <img
                            src={coffee}
                            alt="Coffee"
                            className="w-24 h-24 mx-auto p-4 bg-gray-300 rounded-full hover:bg-amber-900 duration-300"
                        />

                        <h3 className="mt-6 text-2xl font-bold text-amber-900 font-(family-name:--font-merriweather)">
                            Cozy Sit-outs
                        </h3>

                        <p className="mt-4 text-gray-500 font-mono">
                            Perfect spots for morning coffee.
                        </p>

                    </div>

                </div>

            </section>
        </>
    );
};

export default AmenitiesH;