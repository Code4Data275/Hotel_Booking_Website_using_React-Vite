import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { FaCheckCircle } from "react-icons/fa";

const rooms = [
  {
    title: "Poolside Hut",
    description:
      "Experience a peaceful stay surrounded by nature. Ideal for couples looking for comfort and relaxation.",

    images: [
      "./assets/rooms/pool1.jpg",
      "./assets/rooms/pool2.jpg",
      "./assets/rooms/pool3.jpg",
    ],

    amenities: [
      "King Size Bed",
      "Air Conditioner",
      "Free WiFi",
      "Smart TV",
      "Mini Fridge",
      "Hot Water",
      "Pool View",
    ],
  },

  {
    title: "Premium Wooden Hut",
    description:
      "Enjoy premium interiors with extra comfort, beautiful surroundings and a memorable stay.",

    images: [
      "./assets/rooms/premium1.jpg",
      "./assets/rooms/premium2.jpg",
      "./assets/rooms/premium3.jpg",
    ],

    amenities: [
      "King Size Bed",
      "Air Conditioner",
      "Free WiFi",
      "Smart TV",
      "Mini Fridge",
      "Hot Water",
      "Garden View",
    ],
  },

  {
    title: "Family Cottage",
    description:
      "Spacious accommodation perfect for families and groups looking for a relaxing holiday.",

    images: [
      "./assets/rooms/family1.jpg",
      "./assets/rooms/family2.jpg",
      "./assets/rooms/family3.jpg",
    ],

    amenities: [
      "Attached Rooms",
      "King Size Bed",
      "Air Conditioner",
      "Free WiFi",
      "Smart TV",
      "Mini Fridge",
      "Hot Water",
    ],
  },
];

const Rooms = () => {
  return (
    <>
      <div className="bg-gray-100 min-h-screen">

        {/* Heading */}

        <div className="pt-28 md:pt-36 px-4 text-center">

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-amber-900 font-(family-name:--font-merriweather) animate-[fadeSlide_0.9s_ease-out_1]">
            Our Accommodations
          </h2>

          <p className="text-gray-500 text-base sm:text-lg md:text-xl mt-6 leading-relaxed animate-[fadeUp_0.9s_ease-out_1]">
            Choose from our selection of handcrafted wooden huts,
            each designed to provide a blend of rustic charm
            and modern comfort.
          </p>

        </div>

        {/* Cards */}

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-16 space-y-8 md:space-y-14">

          {rooms.map((room, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-xl transition duration-300 hover:shadow-2xl active:scale-[0.99]"
            >

              {/* Carousel */}

              <Carousel
                showThumbs={false}
                showStatus={false}
                infiniteLoop
                autoPlay
                interval={3500}
              >

                {room.images.map((img, i) => (

                  <div key={i}>
                    <img
                      src={img}
                      alt={room.title}
                      className="h-60 sm:h-80 md:h-[450px] object-cover"
                    />
                  </div>

                ))}

              </Carousel>

              {/* Details */}

              <div className="p-5 md:p-8">

                <h3 className="text-2xl md:text-3xl font-bold text-amber-900">
                  {room.title}
                </h3>

                <p className="text-gray-600 mt-4 text-base md:text-lg leading-7">
                  {room.description}
                </p>

                <h4 className="text-lg md:text-xl font-semibold mt-8 mb-4">
                  Amenities
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">

                  {room.amenities.map((item, i) => (

                    <div key={i} className="flex items-center gap-3">

                      <FaCheckCircle className="text-green-600 text-base md:text-lg" />

                      <span className="text-gray-700 text-sm md:text-base">
                        {item}
                      </span>

                    </div>

                  ))}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </>
  );
};

export default Rooms;