import { useState } from "react";

export default function SmartCashOnePage() {
  const [project, setProject] = useState("Mountain View");
  const [unitType, setUnitType] = useState("شقة");
  const [area, setArea] = useState(120);
  const [offer, setOffer] = useState<"silver" | "gold" | "platinum">("gold");

  const pricePerMeter = unitType === "فيلا" ? 22000 : 15000;
  const basePrice = area * pricePerMeter;

  const offers = {
    silver: { discount: 0.1, label: "Silver" },
    gold: { discount: 0.18, label: "Gold" },
    platinum: { discount: 0.25, label: "Platinum" },
  };

  const discountValue = basePrice * offers[offer].discount;
  const finalPrice = basePrice - discountValue;

  return (
    <div className="w-full bg-[#f5f5f5] text-right">
      {/* HERO */}
      <section className="h-screen bg-gradient-to-br from-black to-gray-900 text-white flex items-center">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 text-center md:text-right">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6">
            اشتري وحدتك كاش <br />
            بأفضل عرض في السوق
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 mb-6 sm:mb-8">
            نظام ذكي يبني لك أفضل عرض شراء كاش حسب اختياراتك
          </p>
          <a
            href="#builder"
            className="bg-white text-black px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-base sm:text-lg font-semibold"
          >
            ابدأ الآن
          </a>
        </div>
      </section>

      {/* BUILDER */}
      <section id="builder" className="max-w-7xl mx-auto p-6 sm:p-8 mt-16">
        <div className="bg-white rounded-3xl shadow-xl p-5 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* المشروع */}
          <div>
            <p className="mb-2 text-gray-600">المشروع</p>
            <select
              value={project}
              onChange={(e) => setProject(e.target.value)}
              className="w-full p-3 sm:p-4 border rounded-xl text-right"
            >
              <option>Mountain View</option>
              <option>Palm Hills</option>
              <option>SODIC</option>
            </select>
          </div>

          {/* نوع الوحدة */}
          <div>
            <p className="mb-2 text-gray-600">نوع الوحدة</p>
            <select
              value={unitType}
              onChange={(e) => setUnitType(e.target.value)}
              className="w-full p-3 sm:p-4 border rounded-xl text-right"
            >
              <option>شقة</option>
              <option>فيلا</option>
            </select>
          </div>

          {/* المساحة */}
          <div>
            <p className="mb-2 text-gray-600">المساحة</p>
            <input
              type="range"
              min={80}
              max={400}
              value={area}
              onChange={(e) => setArea(+e.target.value)}
              className="w-full"
            />
            <p className="text-xl sm:text-2xl font-bold mt-2">{area} م²</p>
          </div>

          {/* السعر الأساسي */}
          <div
            className="md:col-span-3 bg-gray-100 p-6 sm:p-8
           rounded-2xl text-center md:text-right"
          >
            <p className="text-gray-600">السعر الأساسي</p>
            <p className="text-1xl sm:text-4xl md:text-4xl font-bold">
              {basePrice.toLocaleString()} جنيه
            </p>
          </div>
        </div>
      </section>

      {/* OFFERS */}
      <section className="max-w-7xl mx-auto p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center">
        {Object.entries(offers).map(([key, o]) => (
          <button
            key={key}
            onClick={() => setOffer(key as "silver" | "gold" | "platinum")}
            className={`p-6 sm:p-8 rounded-3xl border transition ${
              offer === key ? "bg-black text-white" : "bg-white"
            }`}
          >
            <h3 className="text-xl sm:text-2xl font-bold mb-2">{o.label}</h3>
            <p>خصم {o.discount * 100}%</p>
          </button>
        ))}
      </section>

      {/* SUMMARY */}
      <section className="max-w-7xl mx-auto p-6 sm:p-8 mb-12">
        <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
          <div className="text-center md:text-right">
            <p className="text-gray-600">السعر الأساسي</p>
            <p className="text-2xl sm:text-2xl font-bold">
              {basePrice.toLocaleString()} جنيه
            </p>

            <p className="text-gray-600 mt-6">قيمة الخصم</p>
            <p className="text-2xl sm:text-3xl font-bold text-green-600">
              - {discountValue.toLocaleString()} جنيه
            </p>
          </div>

          <div className="text-center md:text-right">
            <p className="text-gray-600">السعر النهائي</p>
            <p className="text-1xl sm:text-4xl md:text-5xl font-bold">
              {finalPrice.toLocaleString()} جنيه
            </p>

            <button className="mt-6 sm:mt-8 w-full sm:w-auto bg-black text-white py-3 sm:py-5 px-6 sm:px-10 rounded-xl text-base sm:text-lg">
              احجز الآن
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
