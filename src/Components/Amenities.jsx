import pool from "../assets/pool.png";
import tree from "../assets/tree.png";
import car from "../assets/car.png";
import power from "../assets/power.png";
import house_clean from "../assets/house-clean.png";
import secure from "../assets/secure.png";
import pool2 from "../assets/pool-2.jpg";

const Amenities = () => {
    const amenities = [
        {
            img: pool,
            title: "Swimming Pool",
            desc: "Crystal clear pool maintained daily. Perfect for a refreshing dip or lounging by the water."
        },
        {
            img: tree,
            title: "Lush Gardens",
            desc: "Beautifully landscaped gardens with walking paths, tropical plants, and peaceful sit-out areas."
        },
        {
            img: car,
            title: "Free Parking",
            desc: "Secure and spacious parking area available for all our guests within the resort premises."
        },
        {
            img: power,
            title: "Power Backup",
            desc: "24/7 power backup generator ensures your comfort is never interrupted."
        },
        {
            img: house_clean,
            title: "Daily Housekeeping",
            desc: "Our dedicated staff ensures your room and surroundings are spotlessly clean every day."
        },
        {
            img: secure,
            title: "Secure & Safe",
            desc: "CCTV surveillance and 24-hour security personnel ensure a safe stay."
        }
    ];

    return (
        <>
            {/* Hero */}

            <section className="bg-amber-900">

                <div className="min-h-[45vh] flex flex-col justify-center items-center text-center px-4">

                    <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-(family-name:--font-merriweather)">
                        Resort Amenities
                    </h2>

                    <p className="text-white mt-6 text-lg sm:text-xl md:text-2xl font-mono max-w-3xl">
                        Everything you need for a comfortable and memorable stay at Aferns.
                    </p>

                </div>

            </section>

            {/* Amenities */}

            <section className="bg-gray-100 py-16">

                <div className="max-w-7xl mx-auto px-4">

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                        {amenities.map((item, index) => (

                            <div
                                key={index}
                                className="bg-white rounded-2xl p-6 shadow hover:shadow-xl transition duration-300 active:scale-[0.98]"
                            >

                                <img
                                    src={item.img}
                                    alt={item.title}
                                    className="w-24 h-24 p-4 border border-gray-300 rounded-xl shadow mx-auto"
                                />

                                <h3 className="mt-6 text-center text-xl font-bold text-amber-900 font-(family-name:--font-merriweather)">
                                    {item.title}
                                </h3>

                                <p className="mt-4 text-center text-gray-500 leading-7">
                                    {item.desc}
                                </p>

                            </div>

                        ))}

                    </div>

                    {/* Bottom Banner */}

                    <div className="relative mt-16 rounded-3xl overflow-hidden">

                        <img
                            src={pool2}
                            alt=""
                            className="w-full h-64 sm:h-80 md:h-[450px] object-cover brightness-50"
                        />

                        <div className="absolute inset-0 flex items-center justify-center px-6">

                            <h2 className="text-center text-white text-2xl sm:text-3xl md:text-5xl font-(family-name:--font-merriweather)">
                                Experience the Perfect Blend of
                                <br />
                                Nature & Comfort
                            </h2>

                        </div>

                    </div>

                </div>

            </section>
        </>
    );
};

export default Amenities;