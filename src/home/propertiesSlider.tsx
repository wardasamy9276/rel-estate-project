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
import luxuryVillaImg from "../assets/imgs/photo-1600585154340-be6161a56a0c.jpg";
import duplexImg from "../assets/imgs/photo-1600607687939-ce8a6c25118c.jpg";
import heroImg from "../assets/imgs/imgHero.jpg";

// ✅ نضيف interface لتعريف نوع البيانات
interface Property {
  id: number;
  title: string;
  price: string;
  location: string;
  type: string;
  rating: number;
  image: string;
  features: string[];
}

const properties: Property[] = [
  {
    id: 1,
    title: "فيلا فاخرة",
    price: "5,000,000 جنيه",
    location: "القاهرة الجديدة",
    type: "فيلا",
    rating: 5,
    image: officeImg,
    features: ["مسبح", "جيم", "حديقة", "جراج", "أمن", "مصعد", "نادي", "تراس"],
  },
  {
    id: 2,
    title: "شقة مودرن",
    price: "1,200,000 جنيه",
    location: "مدينة نصر",
    type: "شقة",
    rating: 4,
    image: landImg,
    features: ["أمن", "مصعد", "جراج", "قريب من المترو", "واي فاي", "تراس"],
  },
  {
    id: 3,
    title: "شقة مفروشة",
    price: "950,000 جنيه",
    location: "المعادي",
    type: "شقة",
    rating: 3,
    image: seaVillaImg,
    features: ["تكييف", "واي فاي", "مصعد", "أمن", "قريبة من الخدمات"],
  },
  {
    id: 4,
    title: "فيلا بحديقة",
    price: "7,500,000 جنيه",
    location: "الشيخ زايد",
    type: "فيلا",
    rating: 5,
    image: apartmentImg,
    features: ["حديقة", "مسبح", "جراج", "أمن", "غرفة مربية", "نادي"],
  },
  {
    id: 5,
    title: "مكتب إداري",
    price: "2,000,000 جنيه",
    location: "التجمع الخامس",
    type: "مكتب",
    rating: 4,
    image: luxuryApartmentImg,
    features: ["إنترنت", "أمن", "جراج", "مصعد", "تكييف مركزي"],
  },
  {
    id: 6,
    title: "شقة اقتصادية",
    price: "700,000 جنيه",
    location: "حلوان",
    type: "شقة",
    rating: 3,
    image: furnishedApartmentImg,
    features: ["قريبة من المواصلات", "مصعد", "غاز", "عداد كهربا"],
  },
  {
    id: 7,
    title: "فيلا بحر",
    price: "9,000,000 جنيه",
    location: "الساحل الشمالي",
    type: "فيلا",
    rating: 5,
    image: luxuryVillaImg,
    features: ["إطلالة بحر", "مسبح", "حديقة", "أمن", "تراس", "جراج"],
  },
  {
    id: 8,
    title: "شقة لوكس",
    price: "2,500,000 جنيه",
    location: "المهندسين",
    type: "شقة",
    rating: 4,
    image: duplexImg,
    features: ["تشطيب فاخر", "مصعد", "أمن", "تكييف", "جراج"],
  },
  {
    id: 9,
    title: "دوبلكس",
    price: "4,200,000 جنيه",
    location: "الرحاب",
    type: "دوبلكس",
    rating: 5,
    image: heroImg,
    features: ["حديقة", "جراج", "أمن", "غرفة ملابس", "تراس"],
  },
  {
    id: 10,
    title: "أرض مباني",
    price: "3,000,000 جنيه",
    location: "6 أكتوبر",
    type: "أرض",
    rating: 4,
    image: seaVillaImg,
    features: ["قريبة من الطريق", "مرخصة", "مرافق", "مساحة كبيرة"],
  },
];

export default function PropertySlider() {
  return (
    <div className="w-full py-12 bg-gray-50">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8">
        عقارات مميزة
      </h2>

      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
      >
        {properties.map((property) => (
          <SwiperSlide key={property.id}>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300 flex flex-col items-center text-center">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-64 sm:h-56 object-cover"
              />
              <div className="p-4 flex flex-col items-center">
                <h3 className="text-xl sm:text-lg font-bold mb-1">
                  {property.title}
                </h3>
                <p className="text-orange-600 font-semibold mb-1 text-lg sm:text-base">
                  {property.price}
                </p>
                <p className="text-gray-500 text-sm mb-2">
                  {property.location}
                </p>
                <p className="text-gray-600 mb-3 text-sm text-center">
                  {property.features.slice(0, 4).join(", ")}
                </p>
                <button className="px-6 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition text-sm sm:text-base">
                  بيع العقارات
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
