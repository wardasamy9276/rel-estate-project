import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import officeImg from "../assets/imgs/photo-1497366216548-37526070297c.jpg";
import landImg from "../assets/imgs/photo-1501183638710-841dd1904471.jpg";
import seaVillaImg from "../assets/imgs/photo-1507089947368-19c1da9775ae.jpg";
import apartmentImg from "../assets/imgs/photo-1522708323590-d24dbb6b0267.jpg";
import luxuryApartmentImg from "../assets/imgs/photo-1560185127-6ed189bf02f4.jpg";
import furnishedApartmentImg from "../assets/imgs/photo-1560448204-e02f11c3d0e2.jpg";
import { Link } from "react-router-dom";

const properties = [
  {
    id: 1,
    title: "فيلا فاخرة",
    price: "5,000,000 جنيه",
    location: "القاهرة الجديدة",
    type: "فيلا",
    rating: 5,
    image: officeImg,
    features: ["مسبح", "جيم", "حديقة", "جراج"],
    isFeatured: true,
  },
  {
    id: 2,
    title: "شقة مودرن",
    price: "1,200,000 جنيه",
    location: "مدينة نصر",
    type: "شقة",
    rating: 4,
    image: landImg,
    features: ["أمن", "مصعد", "جراج"],
    isFeatured: false,
  },
  {
    id: 3,
    title: "فيلا مطلة على البحر",
    price: "5,000,000 جنيه",
    location: "الساحل الشمالي",
    type: "فيلا",
    rating: 5,
    image: seaVillaImg,
    features: ["مسبح", "جيم", "حديقة", "جراج"],
    isFeatured: true,
  },
  {
    id: 4,
    title: "شقة واسعة",
    price: "2,500,000 جنيه",
    location: "القاهرة الجديدة",
    type: "شقة",
    rating: 4,
    image: apartmentImg,
    features: ["أمن", "مصعد", "جراج"],
    isFeatured: true,
  },
  {
    id: 5,
    title: "شقة لوكس",
    price: "3,800,000 جنيه",
    location: "القاهرة الجديدة",
    type: "شقة",
    rating: 5,
    image: luxuryApartmentImg,
    features: ["مسبح", "جيم", "حديقة", "جراج"],
    isFeatured: false,
  },
  {
    id: 6,
    title: "شقة مفروشة",
    price: "3,500,000 جنيه",
    location: "القاهرة الجديدة",
    type: "شقة",
    rating: 5,
    image: furnishedApartmentImg,
    features: ["مسبح", "جيم", "حديقة", "جراج"],
    isFeatured: true,
  },
];

export default function PropertySlider() {
  return (
    <section className="py-12 bg-gradient-to-r from-orange-50 to-orange-100">
      <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-orange-600 mb-8">
        عقارات مميزة
      </h2>

      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {properties.map((property) => (
          <SwiperSlide key={property.id}>
            <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-transform transform hover:scale-105">
              {property.isFeatured && (
                <span className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
                  مميز
                </span>
              )}
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-56 sm:h-64 object-cover"
              />
              <div className="p-5 flex flex-col gap-2">
                <h3 className="text-xl font-bold">{property.title}</h3>
                <p className="text-orange-600 font-semibold">
                  {property.price}
                </p>
                <p className="text-gray-500">{property.location}</p>

                <div className="flex flex-wrap gap-2 mt-2">
                  {property.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 bg-orange-100 text-orange-700 text-xs rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <Link to="/propertyPrices">
                  <button className="mt-4 w-full py-2 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition">
                    تفاصيل العقار
                  </button>
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
