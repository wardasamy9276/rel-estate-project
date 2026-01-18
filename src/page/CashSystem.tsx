import { useState } from "react";
import { Link } from "react-router-dom";

const offers = [
  { id: "standard", name: "كاش عادي", discount: 0.15 },
  { id: "gold", name: "كاش مميز", discount: 0.2 },
  { id: "vip", name: "كاش VIP", discount: 0.25 },
];

export default function CashSystem() {
  const [price, setPrice] = useState(2000000);
  const [selectedOffer, setSelectedOffer] = useState(offers[0]);

  const discountValue = price * selectedOffer.discount;
  const finalPrice = price - discountValue;

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-8">
      <div className="bg-white w-full max-w-5xl rounded-3xl p-10 shadow-sm">
        <h1 className="text-3xl font-bold mb-10">نظام الشراء كاش</h1>

        {/* Price Selector */}
        <div className="mb-10">
          <p className="text-gray-600 mb-2">سعر الوحدة</p>
          <input
            type="range"
            min={500000}
            max={10000000}
            step={50000}
            value={price}
            onChange={(e) => setPrice(+e.target.value)}
            className="w-full"
          />
          <p className="text-3xl font-bold mt-3">
            {price.toLocaleString()} جنيه
          </p>
        </div>

        {/* Offers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {offers.map((offer) => (
            <button
              key={offer.id}
              onClick={() => setSelectedOffer(offer)}
              className={`p-6 rounded-2xl border text-right transition ${
                selectedOffer.id === offer.id
                  ? "border-black bg-black text-white"
                  : "hover:border-gray-400"
              }`}
            >
              <h3 className="text-xl font-bold mb-2">{offer.name}</h3>
              <p>خصم {offer.discount * 100}%</p>
            </button>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-gray-100 rounded-2xl p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-gray-600">السعر الأصلي</p>
            <p className="text-xl font-bold">{price.toLocaleString()} جنيه</p>

            <p className="text-gray-600 mt-4">قيمة الخصم</p>
            <p className="text-xl font-bold text-green-600">
              - {discountValue.toLocaleString()} جنيه
            </p>
          </div>

          <div>
            <p className="text-gray-600">السعر النهائي للكاش</p>
            <p className="text-4xl font-bold">
              {finalPrice.toLocaleString()} جنيه
            </p>
            <Link to={"/cash"}>
              <button className="mt-6 w-full bg-black text-white py-4 rounded-xl text-lg hover:opacity-90 transition">
                احجز كاش الآن
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
