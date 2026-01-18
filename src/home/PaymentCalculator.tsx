import { useState } from "react";

export default function PaymentCalculator() {
  const [price, setPrice] = useState(2000000);
  const [mode, setMode] = useState<"cash" | "installment">("cash");
  const [years, setYears] = useState(5);
  const [downPayment, setDownPayment] = useState(20);

  const cashDiscount = 0.25; // 25% خصم
  const cashPrice = price * (1 - cashDiscount);

  const remaining = price * (1 - downPayment / 100);
  const months = years * 12;
  const monthly = Math.round(remaining / months);

  return (
    <div className="min-h-screen bg-[#f6f6f6] flex items-center justify-center p-4 sm:p-8">
      <div className="bg-white w-full max-w-4xl rounded-3xl p-6 sm:p-10 shadow-lg">
        <h1 className="text-2xl sm:text-3xl font-semibold mb-8 text-center">
          احسب أفضل طريقة دفع لوحدتك
        </h1>

        {/* سعر الوحدة */}
        <div className="mb-8">
          <p className="text-gray-600 mb-2 text-center sm:text-left">
            سعر الوحدة
          </p>
          <input
            type="range"
            min={500000}
            max={5000000}
            step={50000}
            value={price}
            onChange={(e) => setPrice(+e.target.value)}
            className="w-full"
          />
          <p className="text-2xl sm:text-3xl font-bold mt-2 text-center sm:text-left">
            {price.toLocaleString()} جنيه
          </p>
        </div>

        {/* طريقة الدفع */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
          <button
            onClick={() => setMode("cash")}
            className={`px-6 py-3 rounded-xl border transition ${
              mode === "cash"
                ? "bg-black text-white border-black"
                : "bg-white text-black"
            }`}
          >
            كاش
          </button>
          <button
            onClick={() => setMode("installment")}
            className={`px-6 py-3 rounded-xl border transition ${
              mode === "installment"
                ? "bg-black text-white border-black"
                : "bg-white text-black"
            }`}
          >
            تقسيط
          </button>
        </div>

        {/* النتيجة */}
        {mode === "cash" ? (
          <div className="bg-gray-100 rounded-2xl p-6 sm:p-8 text-center">
            <p className="text-gray-600 text-lg">سعر الكاش بعد الخصم</p>
            <p className="text-2xl sm:text-4xl font-bold mt-2">
              {cashPrice.toLocaleString()} جنيه
            </p>
            <p className="text-green-600 mt-2 text-lg">
              وفرت {(price - cashPrice).toLocaleString()} جنيه
            </p>
          </div>
        ) : (
          <div className="bg-gray-100 rounded-2xl p-6 sm:p-8 space-y-6">
            {/* عدد السنين */}
            <div>
              <p className="text-center sm:text-left text-lg">
                عدد السنين: {years}
              </p>
              <input
                type="range"
                min={1}
                max={10}
                value={years}
                onChange={(e) => setYears(+e.target.value)}
                className="w-full mt-2"
              />
            </div>

            {/* المقدم */}
            <div>
              <p className="text-center sm:text-left text-lg">
                المقدم: {downPayment}%
              </p>
              <input
                type="range"
                min={10}
                max={50}
                value={downPayment}
                onChange={(e) => setDownPayment(+e.target.value)}
                className="w-full mt-2"
              />
            </div>

            {/* القسط الشهري */}
            <div className="text-center">
              <p className="text-gray-600 text-lg">القسط الشهري</p>
              <p className="text-3xl sm:text-4xl font-bold mt-2">
                {monthly.toLocaleString()} جنيه
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
