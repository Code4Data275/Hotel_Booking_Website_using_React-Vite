import { Link } from "react-router-dom";
import { useState } from "react";

const Header = () => {

    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
            <header className="fixed top-0 left-0 w-full bg-white shadow z-50">

                <div className="w-full flex items-center justify-between h-20 px-4">

                    {/* Logo */}

                    <div>
                        <h1 className="font-(family-name:--font-merriweather) leading-none">
                            <span className="block text-xl text-amber-800">Aferns</span>
                            <span className="block text-green-500 text-sm font-mono md:hidden">Huts & Shacks</span>
                            <span className="hidden md:inline text-green-500 text-2xl font-mono">Huts & Shacks</span>
                        </h1>
                    </div>

                    {/* Desktop Navigation */}

                    <div className="hidden md:flex items-center gap-10">

                        <nav className="text-lg text-gray-500">
                            <Link to="/" className="px-2 hover:text-amber-900">Home</Link>
                            <Link to="/rooms" className="px-2 hover:text-amber-900">Rooms</Link>
                            <Link to="/amenities" className="px-2 hover:text-amber-900">Amenities</Link>
                            <Link to="/gallery" className="px-2 hover:text-amber-900">Gallery</Link>
                        </nav>

                        <button
                            className="bg-amber-900 text-white px-6 py-3 rounded-full hover:bg-green-600 duration-300"
                            onClick={() =>
                                window.open(
                                    "https://wa.me/918552028483?text=Hello, I would like to book a room at Aferns Huts and Shack. Please share availability and rates."
                                )
                            }
                        >
                            Book on WhatsApp{" "}
                            <span className="text-green-400">
                                <ion-icon name="logo-whatsapp"></ion-icon>
                            </span>
                        </button>

                    </div>

                    {/* Mobile Right Side */}

                    <div className="flex md:hidden items-center gap-2">
                        <button className="bg-green-600 text-white px-3 py-2 rounded-full flex items-center gap-1 text-xs font-medium whitespace-nowrap"
                                onClick={() =>
                                            window.open("https://wa.me/918552028483?text=Hello, I would like to book a room at Aferns Huts and Shack.")}
                        >
                            <span>Book</span>
                            <ion-icon name="logo-whatsapp" class="text-base"></ion-icon>
                        </button>

                        <button className="text-3xl" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
                    </div>
                </div>

                {/* Mobile Menu */}

                {menuOpen && (
                    <div className="lg:hidden bg-white border-t">

                        <nav className="flex flex-col p-4 text-lg">

                            <Link to="/" className="py-2">Home</Link>

                            <Link to="/rooms" className="py-2">Rooms</Link>

                            <Link to="/amenities" className="py-2">Amenities</Link>

                            <Link to="/gallery" className="py-2">Gallery</Link>

                        </nav>

                    </div>
                )}

            </header>
        </>
    );
};

export default Header;