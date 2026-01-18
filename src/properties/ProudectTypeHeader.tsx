// import React from "react";
import villaImg from "../assets/imgs/photo-1497366216548-37526070297c.jpg";
import apartmentImg from "../assets/imgs/photo-1501183638710-841dd1904471.jpg";
import officeImg from "../assets/imgs/photo-1507089947368-19c1da9775ae.jpg";

type Property = {
  id: number;
  title: string;
  price: string;
  location: string;
  type: string;
  features: string[];
  image: string;
};

const properties: Property[] = [
  {
    id: 1,
    title: "فيلا فاخرة",
    price: "5,000,000 جنيه",
    location: "القاهرة الجديدة",
    type: "فيلا",
    image: villaImg,
    features: ["مسبح", "جيم", "حديقة", "جراج"],
  },
  {
    id: 2,
    title: "شقة مودرن",
    price: "1,200,000 جنيه",
    location: "مدينة نصر",
    type: "شقة",
    image: apartmentImg,
    features: ["أمن", "مصعد", "جراج"],
  },
  {
    id: 3,
    title: "مكتب إداري",
    price: "3,500,000 جنيه",
    location: "التجمع الخامس",
    type: "مكتب",
    image: officeImg,
    features: ["أمن", "مصعد", "جراج", "واي فاي"],
  },
  {
    id: 1,
    title: "فيلا فاخرة مطلة على البحيرة",
    price: "8,500,000 جنيه",
    location: "الساحل الشمالي",
    type: "فيلا",
    image: villaImg,
    features: ["مسبح", "جيم", "حديقة واسعة", "تراس", "أمن", "جراج"],
  },
  {
    id: 2,
    title: "شقة مودرن بعفش كامل",
    price: "2,200,000 جنيه",
    location: "مدينة نصر",
    type: "شقة",
    image: apartmentImg,
    features: ["أمن", "مصعد", "جراج", "تكييف مركزي"],
  },
  {
    id: 3,
    title: "مكتب إداري راقي",
    price: "4,500,000 جنيه",
    location: "التجمع الخامس",
    type: "مكتب",
    image: officeImg,
    features: ["إنترنت", "أمن", "مصعد", "جراج"],
  },
  {
    id: 4,
    title: "أرض مباني كبيرة",
    price: "3,000,000 جنيه",
    location: "6 أكتوبر",
    type: "أرض",
    image: officeImg,
    features: ["مرخصة", "مساحة واسعة", "قريبة من الطريق الرئيسي"],
  },
  {
    id: 5,
    title: "شقة دوبلكس واسعة",
    price: "5,200,000 جنيه",
    location: "الرحاب",
    type: "دوبلكس",
    image: officeImg,
    features: ["مصعد", "تراس كبير", "أمن", "غرفة ملابس"],
  },
  {
    id: 6,
    title: "فيلا على البحر الأحمر",
    price: "12,000,000 جنيه",
    location: "الغردقة",
    type: "فيلا",
    image: officeImg,
    features: ["إطلالة بحرية", "مسبح", "تراس", "حديقة", "أمن"],
  },
  {
    id: 7,
    title: "شقة اقتصادية جديدة",
    price: "900,000 جنيه",
    location: "حلوان",
    type: "شقة",
    image: apartmentImg,
    features: ["قريبة من المواصلات", "مصعد", "عداد كهرباء"],
  },
  {
    id: 8,
    title: "مكتب صغير للشركات الناشئة",
    price: "1,800,000 جنيه",
    location: "المهندسين",
    type: "مكتب",
    image: officeImg,
    features: ["إنترنت", "أمن", "مصعد"],
  },
  {
    id: 9,
    title: "فيلا دوبلكس فاخرة",
    price: "10,500,000 جنيه",
    location: "التجمع الخامس",
    type: "فيلا",
    image: villaImg,
    features: ["مسبح", "جيم", "حديقة", "تراس", "غرفة خادمة"],
  },
  {
    id: 10,
    title: "شقة لوكس مفروشة",
    price: "3,800,000 جنيه",
    location: "القاهرة الجديدة",
    type: "شقة",
    image: apartmentImg,
    features: ["مسبح", "جيم", "أمن", "تراس"],
  },
];

export default function PropertyPrices() {
  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-12">
        جميع الأسعار للعقارات
      </h1>
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <div
            key={property.id}
            className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-transform transform hover:scale-105"
          >
            <img
              src={property.image}
              alt={property.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-6 flex flex-col gap-3">
              <h2 className="text-2xl font-bold">{property.title}</h2>
              <p className="text-orange-600 font-semibold text-xl">
                {property.price}
              </p>
              <p className="text-gray-500">{property.location}</p>
              <p className="text-gray-600 font-medium">{property.type}</p>

              <div className="flex flex-wrap gap-2 mt-2">
                {property.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
