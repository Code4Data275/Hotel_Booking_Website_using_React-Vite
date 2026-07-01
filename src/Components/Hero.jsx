import { useNavigate } from "react-router-dom";
import swimming_pool from '../assets/swimming_pool.jpg';

const Hero = () => {
    const navigate = useNavigate();

    return (
        <>
            <div className="min-h-[100svh] pt-20 flex items-center justify-center bg-cover bg-center bg-no-repeat flex items-center justify-center px-5 sm:px-8"
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.5), rgba(20,20,20,0.5)), url(${swimming_pool})`
                }}>

                <div className="text-center max-w-3xl">

                    <h1 className="text-5xl sm:text-6xl lg:text-8xl text-white font-(family-name:--font-merriweather) animate-[fadeSlide_0.9s_ease-out_1]">
                        Relax. Unwind.
                    </h1>

                    <p className="text-white mt-5 text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed font-mono animate-[fadeUp_0.9s_ease-out_1] leading-relaxed">
                        Experience the peaceful charm of wooden huts and nature at
                        <br />
                        <span className="font-semibold">
                            Aferns Huts &amp; Shacks
                        </span>
                    </p>

                    <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">

                        <button
                            type="button"
                            className="w-full max-w-xs mx-auto py-3 rounded-full bg-amber-900 text-white hover:bg-green-600 duration-300"
                            onClick={() =>
                                window.open(
                                    "https://wa.me/918552028483?text=Hello, I would like to book a room at Aferns Huts and Shack. Please share availability and rates."
                                )
                            }
                        >
                            Book on WhatsApp{" "}
                            <span className="text-green-500">
                                <ion-icon name="logo-whatsapp"></ion-icon>
                            </span>
                        </button>

                        <button
                            type="button"
                            className="w-full max-w-xs mx-auto py-3 rounded-full border border-white text-white bg-black/30 hover:bg-black/50 duration-300"
                            onClick={() => navigate("/rooms")}
                        >
                            View Rooms
                        </button>

                    </div>

                </div>

            </div>
        </>
    );
};

export default Hero;