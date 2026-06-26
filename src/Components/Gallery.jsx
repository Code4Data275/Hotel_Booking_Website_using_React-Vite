import { useState } from "react";

const Gallery = () => {
    const galleryImages = [
        { id: 1, src: "../assets/room-1.jpg", category: "Rooms" },
        { id: 2, src: "../assets/room-2.jpg", category: "Rooms" },
        { id: 3, src: "../assets/room-3.jpg", category: "Rooms" },
        { id: 4, src: "../assets/room-4.jpg", category: "Rooms" },
        { id: 5, src: "../assets/swimming_pool.jpg", category: "Pool" },
        { id: 6, src: "../assets/entrance-1.jpg", category: "Entrance" },
        { id: 7, src: "../assets/entrance-2.jpg", category: "Entrance" },
        { id: 8, src: "../assets/ground-1.jpg", category: "Garden" },
        { id: 9, src: "../assets/ground-2.jpg", category: "Garden" },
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