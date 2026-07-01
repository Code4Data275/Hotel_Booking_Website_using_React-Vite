import { useNavigate } from "react-router-dom";
import gallery_3 from "../assets/gallery-3.jpg";
import gallery_2 from "../assets/gallery-2.jpg";
import swimming_pool from "../assets/swimming_pool.jpg";
import gallery_1 from "../assets/gallery-1.jpg";

const Glimpse = () => {
    const navigate = useNavigate();

    const images = [
        gallery_3,
        gallery_2,
        swimming_pool,
        gallery_1,
    ];

    return (
        <>
            <section className="bg-black py-16 px-6">

                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-12">
                        <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-(family-name:--font-merriweather) font-bold animate-[fadeSlide_0.9s_ease-out_1]">
                            Glimpses of Paradise
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                        {images.map((image, index) => (
                            <div
                                key={index}
                                className="overflow-hidden rounded-2xl shadow-lg shadow-white/20"
                            >
                                <img
                                    src={image}
                                    alt={`Gallery ${index + 1}`}
                                    className="w-full h-64 sm:h-72 lg:h-80 object-cover hover:scale-110 duration-500 animate-[fadeSlide_0.9s_ease-out_1]"
                                />
                            </div>
                        ))}

                    </div>

                    <div className="flex justify-center mt-12">

                        <button
                            className="bg-white text-black px-8 py-3 rounded-full hover:brightness-75 duration-300 animate-[fadeUp_0.9s_ease-out_1]"
                            onClick={() => navigate("/gallery")}
                        >
                            View Full Gallery
                        </button>

                    </div>

                </div>

            </section>
        </>
    );
};

export default Glimpse;