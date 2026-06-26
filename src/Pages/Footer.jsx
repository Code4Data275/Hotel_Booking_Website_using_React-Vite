import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <>
            <footer className="bg-white py-12 px-6">

                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

                    {/* About */}

                    <div>
                        <h2 className="text-3xl font-(family-name:--font-merriweather) font-bold text-amber-900 animate-[fadeSlide_0.9s_ease-out_1]">
                            Aferns
                        </h2>

                        <p className="mt-4 text-gray-500 text-base sm:text-lg font-mono leading-7 animate-[fadeUp_0.9s_ease-out_1]">
                            A peaceful resort surrounded by greenery, wooden
                            cottages, and tropical vibes. Your perfect Goa
                            getaway.
                        </p>
                    </div>

                    {/* Quick Links */}

                    <div>
                        <h2 className="text-3xl font-(family-name:--font-merriweather) font-bold text-gray-700 animate-[fadeSlide_0.9s_ease-out_1]">
                            Quick Links
                        </h2>

                        <ul className="mt-4 space-y-3 text-lg">

                            <li>
                                <Link to="/" className="hover:text-amber-900">
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link to="/rooms" className="hover:text-amber-900">
                                    Rooms & Huts
                                </Link>
                            </li>

                            <li>
                                <Link to="/amenities" className="hover:text-amber-900">
                                    Amenities
                                </Link>
                            </li>

                            <li>
                                <Link to="/gallery" className="hover:text-amber-900">
                                    Gallery
                                </Link>
                            </li>

                        </ul>
                    </div>

                    {/* Contact */}

                    <div>
                        <h2 className="text-3xl font-(family-name:--font-merriweather) font-bold text-gray-700 animate-[fadeSlide_0.9s_ease-out_1]">
                            Contact Us
                        </h2>

                        <ul className="mt-5 space-y-5">

                            <li className="flex items-start gap-4">
                                <ion-icon
                                    name="location-outline"
                                    class="text-2xl text-amber-900"
                                ></ion-icon>

                                <span className="text-gray-500 text-lg font-mono">
                                    Goa, India
                                </span>
                            </li>

                            <li className="flex items-start gap-4">
                                <ion-icon
                                    name="call-outline"
                                    class="text-2xl text-amber-900"
                                ></ion-icon>

                                <a
                                    href="tel:+918552028483"
                                    className="text-gray-500 text-lg font-mono hover:text-amber-900"
                                >
                                    +91 85520 28483
                                </a>
                            </li>

                            <li className="flex items-start gap-4">
                                <ion-icon
                                    name="mail-outline"
                                    class="text-2xl text-amber-900"
                                ></ion-icon>

                                <a
                                    href="mailto:aferns8924@gmail.com"
                                    className="text-gray-500 text-lg font-mono break-all hover:text-amber-900"
                                >
                                    aferns8924@gmail.com
                                </a>
                            </li>

                        </ul>
                    </div>

                </div>

                <hr className="my-10 border-gray-300" />

                <p className="text-center text-gray-500 text-sm sm:text-base animate-[fadeSlide_0.9s_ease-out_1]">
                    © 2026 Aferns Huts & Shacks. All rights reserved.
                </p>

            </footer>
        </>
    );
};

export default Footer;