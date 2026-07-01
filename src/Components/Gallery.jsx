import { useState } from "react";
import room_1 from "../assets/room-1.jpg";
import room_2 from "../assets/room-2.jpg";
import room_3 from "../assets/room-3.jpg";
import room_4 from "../assets/room-4.jpg";
import room_5 from "../assets/room-5.jpg";
import room_6 from "../assets/room-6.jpg";
import room_7 from "../assets/room-7.jpeg";
import room_9 from "../assets/room-9.jpeg";
import room_10 from "../assets/room-10.jpeg";
import room_11 from "../assets/room-11.jpeg";
import room_12 from "../assets/room-12.jpeg";
import room_13 from "../assets/room-13.jpeg";
import room_14 from "../assets/room-14.jpeg";
import swimming_pool from "../assets/swimming_pool.jpg";
import pool_3 from "../assets/pool-3.jpg";
import pool_4 from "../assets/pool-4.jpg";
import pool_5 from "../assets/pool-5.jpg";
import pool_6 from "../assets/pool-6.jpg";
import pool_7 from "../assets/pool-7.jpg";
import entrance_1 from "../assets/entrance-1.jpg";
import entrance_2 from "../assets/entrance-2.jpg"
import entrance_3 from "../assets/entrance-3.jpg";
import entrance_4 from "../assets/entrance-4.jpg";
import entrance_5 from "../assets/entrance-5.jpg";
import entrance_6 from "../assets/entrance-6.jpg";
import garden_1 from "../assets/garden-1.jpg";
import garden_2 from "../assets/garden-2.jpg";
import garden_3 from "../assets/garden-3.jpg";
import garden_4 from "../assets/garden-4.jpg";
import garden_5 from "../assets/garden-5.jpg";
import gallery_1 from "../assets/gallery-1.jpg";
import garden_7 from "../assets/garden-7.jpg";
const Gallery = () => {
    const galleryImages = [
        { id: 1, src: room_1, category: "Rooms" },
        { id: 2, src: room_2, category: "Rooms" },
        { id: 3, src: room_3, category: "Rooms" },
        { id: 4, src: room_4, category: "Rooms" },
        { id: 5, src: room_5, category: "Rooms" },
        { id: 6, src: room_6, category: "Rooms" },
        { id: 7, src: room_7, category: "Rooms" },
        { id: 8, src: room_9, category: "Rooms" },
        { id: 9, src: room_10, category: "Rooms" },
        { id: 10, src: room_11, category: "Rooms" },
        { id: 11, src: room_12, category: "Rooms" },
        { id: 12, src: room_13, category: "Rooms" },
        { id: 13, src: room_14, category: "Rooms" },
        { id: 14, src: swimming_pool, category: "Pool" },
        { id: 15, src: pool_4, category: "Pool"},
        { id: 16, src: pool_3, category: "Pool" },
        { id: 17, src: pool_5, category: "Pool" },
        { id: 18, src: pool_6, category: "Pool" },
        { id: 19, src: pool_7, category: "Pool" },
        { id: 20, src: entrance_1, category: "Entrance" },
        { id: 21, src: entrance_2, category: "Entrance" },
        { id: 22, src: entrance_3, category: "Entrance" },
        { id: 23, src: entrance_4, category: "Entrance" },
        { id: 24, src: entrance_5, category: "Entrance" },
        { id: 25, src: entrance_6, category: "Entrance" },
        { id: 26, src: garden_1, category: "Garden" },
        { id: 27, src: garden_2, category: "Garden" },
        { id: 28, src: garden_3, category: "Garden" },
        { id: 29, src: garden_4, category: "Garden" },
        { id: 30, src: garden_5, category: "Garden" },
        { id: 31, src: gallery_1, category: "Garden" },
        { id: 32, src: garden_7, category: "Garden" }
    ];

    const [activeCategory, setActiveCategory] = useState("All");

    const filteredImages =
        activeCategory === "All"
            ? galleryImages
            : galleryImages.filter((img) => img.category === activeCategory);

    return (
        <>
            <section className="bg-gray-100 min-h-screen">

                {/* Heading */}

                <div className="pt-28 md:pt-36 text-center px-4">

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-(family-name:--font-merriweather) font-bold text-amber-900 animate-[fadeSlide_0.9s_ease-out_1]">
                        Gallery
                    </h2>

                    <p className="mt-4 text-base sm:text-lg md:text-xl text-gray-500 font-mono animate-[fadeUp_0.9s_ease-out_1]">
                        Take a visual tour of our tropical paradise
                    </p>

                </div>

                {/* Category Buttons */}

                <div className="flex flex-wrap justify-center gap-3 px-4 mt-10 mb-10">

                    {["All", "Rooms", "Pool", "Garden", "Entrance"].map((cat) => (

                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-5 py-2 rounded-full transition duration-300 active:scale-95 ${
                                activeCategory === cat
                                    ? "bg-amber-900 text-white"
                                    : "bg-white text-gray-700 hover:bg-gray-300"
                            }`}
                        >
                            {cat}
                        </button>

                    ))}

                </div>

                {/* Images */}

                <div className="max-w-7xl mx-auto px-4 pb-16">

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                        {filteredImages.map((img) => (

                            <div
                                key={img.id}
                                className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition duration-300 active:scale-[0.98]"
                            >

                                <img
                                    src={img.src}
                                    alt={img.category}
                                    className="w-full h-60 sm:h-64 md:h-72 object-cover hover:scale-105 transition duration-500"
                                />

                            </div>

                        ))}

                    </div>

                </div>

            </section>
        </>
    );
};

export default Gallery;