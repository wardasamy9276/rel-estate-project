import React, { useState } from "react";
import officeImg from "../assets/imgs/photo-1497366216548-37526070297c.jpg";
import landImg from "../assets/imgs/photo-1501183638710-841dd1904471.jpg";
import seaVillaImg from "../assets/imgs/photo-1507089947368-19c1da9775ae.jpg";
import apartmentImg from "../assets/imgs/photo-1522708323590-d24dbb6b0267.jpg";
import luxuryApartmentImg from "../assets/imgs/photo-1560185127-6ed189bf02f4.jpg";
import furnishedApartmentImg from "../assets/imgs/photo-1560448204-e02f11c3d0e2.jpg";
import BackBoutton from "@/properties/BackBoutton";
import icon from "../assets/Deleted/Back.svg";

type Property = {
  id: number;
  title: string;
  price: string;
  location: string;
  type: string;
  rating: number;
  image: string;
  features: string[];
  isFeatured: boolean;
};

const properties: Property[] = [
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
  {
    id: 7,
    title: "فيلا جبلية",
    price: "6,200,000 جنيه",
    location: "الساحل الشمالي",
    type: "فيلا",
    rating: 5,
    image: officeImg,
    features: ["مسبح", "حديقة كبيرة", "جيم"],
    isFeatured: true,
  },
  {
    id: 8,
    title: "شقة ديلوكس",
    price: "2,800,000 جنيه",
    location: "المهندسين",
    type: "شقة",
    rating: 4,
    image: landImg,
    features: ["أمن", "مصعد", "جراج"],
    isFeatured: false,
  },
  {
    id: 9,
    title: "شقة بانوراما",
    price: "3,200,000 جنيه",
    location: "مدينة نصر",
    type: "شقة",
    rating: 5,
    image: apartmentImg,
    features: ["مسبح", "حديقة", "جراج"],
    isFeatured: true,
  },
  {
    id: 10,
    title: "فيلا خاصة",
    price: "7,500,000 جنيه",
    location: "القاهرة الجديدة",
    type: "فيلا",
    rating: 5,
    image: seaVillaImg,
    features: ["مسبح", "جيم", "حديقة", "جراج", "تراس"],
    isFeatured: true,
  },
];

const PropertyPricesPage = () => {
  const [search, setSearch] = useState("");

  const filteredProperties = properties.filter(
    (property) =>
      property.title.toLowerCase().includes(search.toLowerCase()) ||
      property.location.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold mb-6 text-center">
        كل العقارات والأسعار
      </h1>

      {/* Search */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="ابحث عن عقار أو موقع"
          className="w-full sm:w-1/2 border rounded-lg p-3"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Grid لكل العقارات */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProperties.map((property) => (
          <div
            key={property.id}
            className="relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-transform transform hover:scale-105"
          >
            {property.isFeatured && (
              <span className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
                مميز
              </span>
            )}
            <img
              src={property.image}
              alt={property.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-5 flex flex-col gap-2">
              <h3 className="text-2xl font-bold">{property.title}</h3>
              <p className="text-orange-600 font-semibold">{property.price}</p>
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
            </div>
          </div>
        ))}
      </div>
      <BackBoutton
        title="مرحبا بكم "
        className="text-yellow-100 bg-amber-600
         border-amber-600 mt-10"
      />
    </div>
  );
};

export default PropertyPricesPage;
