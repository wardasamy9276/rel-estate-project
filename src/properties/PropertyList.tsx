import React, { useState } from "react";

type Property = {
  id: number;
  title: string;
  price: string;
  location: string;
  type: string;
  features: string[];
  offer?: string;
};

const properties: Property[] = [
  {
    id: 1,
    title: "فيلا الأحلام",
    price: "6,500,000 جنيه",
    location: "التجمع الخامس",
    type: "فيلا",
    features: ["مسبح", "جيم", "حديقة", "جراج", "تراس"],
    offer: "خصم 5% لمدة محدودة",
  },
  {
    id: 2,
    title: "شقة عصرية",
    price: "1,500,000 جنيه",
    location: "مدينة نصر",
    type: "شقة",
    features: ["أمن", "مصعد", "جراج", "واي فاي"],
    offer: "سعر خاص لأول 3 مشتريات",
  },
  {
    id: 3,
    title: "مكتب إداري فاخر",
    price: "4,000,000 جنيه",
    location: "القاهرة الجديدة",
    type: "مكتب",
    features: ["أمن", "مصعد", "جراج", "إنترنت"],
    offer: "موقف سيارات مجاني للشهر الأول",
  },
  {
    id: 4,
    title: "أرض تجارية",
    price: "3,200,000 جنيه",
    location: "6 أكتوبر",
    type: "أرض",
    features: ["مرخصة", "مساحة كبيرة", "قريبة من الطريق الرئيسي"],
  },
  {
    id: 5,
    title: "دوبلكس حديث",
    price: "4,800,000 جنيه",
    location: "الرحاب",
    type: "دوبلكس",
    features: ["حديقة", "تراس", "مصعد", "أمن"],
    offer: "قسط بدون فوائد لمدة 6 أشهر",
  },
  {
    id: 6,
    title: "فيلا مطلة على البحر",
    price: "9,500,000 جنيه",
    location: "الساحل الشمالي",
    type: "فيلا",
    features: ["إطلالة بحرية", "مسبح", "حديقة", "جراج", "تراس"],
  },
];

export default function PropertyAccordion() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleAccordion = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-4xl font-bold text-center mb-10">
        قائمة جميع العقارات
      </h1>

      <div className="max-w-3xl mx-auto space-y-4">
        {properties.map((property) => (
          <div
            key={property.id}
            className="bg-white rounded-xl shadow-md overflow-hidden"
          >
            {/* Header */}
            <button
              onClick={() => toggleAccordion(property.id)}
              className="w-full text-left px-6 py-4 flex justify-between items-center font-semibold text-lg hover:bg-gray-100 transition"
            >
              <span>
                {property.title} - {property.price}
              </span>
              <span>{openId === property.id ? "▲" : "▼"}</span>
            </button>

            {/* Content */}
            {openId === property.id && (
              <div className="px-6 py-4 border-t border-gray-200">
                <p>
                  <strong>الموقع:</strong> {property.location}
                </p>
                <p>
                  <strong>نوع العقار:</strong> {property.type}
                </p>
                <p className="mt-2">
                  <strong>المميزات:</strong>{" "}
                  {property.features.length > 0
                    ? property.features.join(", ")
                    : "لا توجد مميزات"}
                </p>
                {property.offer && (
                  <p className="mt-2 text-green-700 font-semibold">
                    {property.offer}
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
