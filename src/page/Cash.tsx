import { Link } from "react-router-dom";
import ImgCashOffers from "../assets/imgs/photo-1522708323590-d24dbb6b0267.jpg";
export default function CashOffers() {
  return (
    <div className="w-full">
      {/* الهيرو */}
      <section className="bg-[#1E2460] text-white py-24 text-center">
        <h1 className="text-5xl font-bold mb-4">عروض الدفع الكاش</h1>
        <p className="text-xl opacity-90">
          خصومات حصرية على أفضل المشاريع – لفترة محدودة
        </p>
      </section>

      {/* ليه الكاش */}
      <section className="max-w-7xl mx-auto py-20 px-8">
        <h2 className="text-4xl font-bold mb-12 text-center">ليه تشتري كاش؟</h2>

        <div className="grid md:grid-cols-4 gap-8">
          {["خصومات كبيرة", "أولوية في الحجز", "بدون فوائد", "استلام أسرع"].map(
            (ميزة, i) => (
              <div
                key={i}
                className="p-8 rounded-3xl shadow-lg text-center bg-white"
              >
                <h3 className="text-xl font-bold">{ميزة}</h3>
              </div>
            )
          )}
        </div>
      </section>

      {/* الأرقام */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-3 gap-10 text-center">
          <div className="bg-white p-10 rounded-3xl shadow">
            <h3 className="text-5xl font-bold text-green-600">30%</h3>
            <p className="mt-2">أقصى خصم</p>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow">
            <h3 className="text-5xl font-bold text-green-600">0%</h3>
            <p className="mt-2">فوائد</p>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow">
            <h3 className="text-5xl font-bold text-green-600">100%</h3>
            <p className="mt-2">وحدات جاهزة</p>
          </div>
        </div>
      </section>

      {/* المشاريع */}
      <section className="max-w-7xl mx-auto py-24 px-8">
        <h2 className="text-4xl font-bold mb-12 text-center">
          مشاريع متاحة بنظام الكاش
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {[1, 2, 3].map((مشروع) => (
            <div
              key={مشروع}
              className="rounded-3xl overflow-hidden shadow-lg bg-white"
            >
              <div className="h-56 bg-gray-300">
                <img src={ImgCashOffers} alt="ImgCashOffers" />
              </div>

              <div className="p-9">
                <h3 className="text-xl font-bold mb-2">اسم المشروع</h3>

                <p className="line-through text-gray-400">3,000,000 EGP</p>
                <p className="text-2xl font-bold text-green-600">
                  2,400,000 EGP
                </p>
                <Link to={"/bookingPage"}>
                  <button className="mt-4 w-full bg-[#1E2460] text-white py-3 rounded-xl hover:opacity-90">
                    احجز الآن
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1E2460] text-white py-20 text-center">
        <h2 className="text-4xl font-bold mb-6">عايز أفضل عرض كاش؟</h2>
        <Link to={"/booking"}>
          <button className="bg-white text-[#1E2460] px-10 py-4 rounded-2xl font-bold text-lg">
            كلمنا الآن
          </button>
        </Link>
      </section>
    </div>
  );
}
