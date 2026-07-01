import wooden_huts from "../assets/wooden_huts.jpg";
const About = () => {
    return (
        <>
            <section className="bg-gray-300 brightness-90 py-16 px-6 lg:px-20 pb-20">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">

                    {/* Text */}
                    <div className="flex-1">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-amber-800 font-(family-name:--font-merriweather) animate-[fadeSlide_0.6s_ease-out_1]">
                            A Hidden Gem in <br /> Nature
                        </h2>

                        <p className="mt-6 text-lg sm:text-xl lg:text-2xl font-mono text-gray-600 leading-relaxed animate-[fadeSlide_0.6s_ease-out_1]">
                            Nestled amidst lush greenery, Aferns Huts & Shacks offers a
                            perfect escape from the hustle. Our eco-friendly wooden
                            cottages are designed to provide comfort while keeping you
                            close to nature. Whether you're a couple looking for a
                            romantic getaway or a family seeking tranquility, our resort
                            is your home away from home.
                        </p>
                    </div>

                    {/* Image */}
                    <div className="flex-1 relative flex justify-center">

                        <div className="w-full max-w-md lg:max-w-xl rounded-2xl overflow-hidden">
                            <img
                                src={wooden_huts}
                                alt="Wooden huts"
                                className="w-full h-[280px] sm:h-[400px] lg:h-[520px] object-cover brightness-50 hover:brightness-100 hover:scale-105 duration-500"
                            />
                        </div>

                        {/* Review Card */}
                        <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 lg:left-auto lg:right-8 lg:translate-x-0 bg-white rounded-xl shadow-xl p-5 w-[90%] sm:w-[340px] animate-[fadeUp_0.6s_ease-out_1]">

                            <h3 className="text-center text-lg font-semibold font-(family-name:--font-merriweather)">
                                "Peaceful, beautiful, and <br />
                                absolutely relaxing."
                            </h3>

                            <div className="flex justify-center gap-1 mt-3">
                                {[1,2,3,4,5].map((i)=>(
                                    <img
                                        key={i}
                                        src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAAEJ0lEQVR4nO2ZvW8bdRzGf1Q09r357MT3YikTZSgIwdAWCZA6MYBQ/oIKykCHDlUZujcUlQ2pVMAYJFQQUgckhKCxHb/cxU7sOunZvoiKdkCZUFGGVlS0gd/vQXcXv9upae4SG/mRnsny3ef5+vHd92xCJppoosAEW3sVdf0EGUfB0lTY2kPXlqaScRPq2jxsHag71ubJOAm/Ph+Crf+OuubAAzX1HoqzHBkXwU6cacHvuKp+QMZBAHkGNXWjCV5THXjAUm87r5FRF6r6221Tb8ADluL4LTLqQk1L9YW/pQDr8UUyyoKlvQRLZX3hvQDAuvIKGVXBUr/qqkwXfByozCyQkb1xWcpfPVNvh19zAkw/QiWeIKMmWMrH/SvTBr8243wCji+RURKKsxys+B994RvgLXjg5vQWLE04uOu8reioxY/B0uZgKWdhKdcGVqYd3IP3XJ6+hlLsLMrROazKx1BSdF/uE6grR7Chn4SdOIW6fgE1/Qpq6nVUtQKq6iaq6vbuV5kB8A1wDx4ox4CSZ7YadU1Xotu0KG/SFblAi5HrtBi5goJ0AcuRUyiIJ2HKz+0Ov5H4yF3AWktY9zrQfWMatjKd4H3g2UrDMlhxx4WI5+WGJcAQLw4OYOunUddZE757Heg39eEr0wHeCy+3wHvgJTBTAjUkBlN67wkV0t9FXdvumXoAlWH94Bvg3fCm9A8M8cxw34Oa+iaq2oNRqAxzJy8+RF56Zyj4Zoh1/QSqyr2DrAzz4LdgiG/8J/hWnZQjsOJ3DqIyzIHPi78hKx59KvhmCOf6vB6/5U9l5KEqwzx4G1ludk/wzRC2ImItntyPyjAXXsghFZN9ge94zq3MfBdkZZghOvDfo0i44NaIysynQVSGOfCG+DlADgUC3xGkHLvqZ2WYO3nxauDgzQCl2Cd+VYbtmOaFy/sXoBxb8qMyzHHeM83x6f2BBzmEUvT+XivTghfAcgJoln+Ai/vR/9XpF/dcmXwnPHOc5YGc+ELwAVbk9/2oTBM858G7ATL86cAD0FX5Sz8q44ELTXiW4UGXwl8EH6AYrfhVGbYD7pkDTYdvBgqPLAnTovx44NQ7dhlhC4ZwDlnhHM0JW/0qwxrwS5xrusQ9ds4RXICC9PoT19+8RGle/BoFofmnBkw5RrP8ZzQj/N0JzzXhWdpxGEiFXwsuQFH+cNf11xAzMISXB74/Kx6lGe6nXviw51QYSE6dDywAXZa+7QtuSpsw+d2fVduDpLk5mubudsM7pouhb4ILUJDudj6nin/SvDT/NL1FhRxGeuo8TYfve/AhsGQINDl1JxB4t8dmhDnw1JAoNcUF5Pk9/8aJn/kETU0t0GSIugFuhBh+JDF/qNtPtKgJ1BBvU1PKYTly3PfjJ589Tm9M5eji4V/wA+H9Pv5EE/1f9S9M4cKBWKiMUAAAAABJRU5ErkJggg=="
                                        alt="star"
                                        className="w-6 h-6"
                                    />
                                ))}
                            </div>

                        </div>

                    </div>

                </div>
            </section>
        </>
    );
};

export default About;