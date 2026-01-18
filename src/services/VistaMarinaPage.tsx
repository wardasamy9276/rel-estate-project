import { Link } from "react-router-dom";
import imgAsahl from "../assets/imgs/photo-1560448204-e02f11c3d0e2.jpg";
export default function VistaMarinaPage() {
  const units = [
    { rooms: 2, baths: 1, area: 70, price: 2500000 },
    { rooms: 3, baths: 1, area: 100, price: 3000000 },
    { rooms: 3, baths: 2, area: 130, price: 3500000 },
    { rooms: 4, baths: 1, area: 170, price: 4500000 },
    { rooms: 4, baths: 2, area: 200, price: 5000000 },
    { rooms: 4, baths: 3, area: 240, price: 6000000 },
  ];

  const similarProjects = [
    {
      name: "قرية كاي الساحل الشمالي",
      developer: "مصر إيطاليا",
      price: 8300000,
    },
    {
      name: "قرية سمر الساحل الشمالي",
      developer: "الأهلي صبور",
      price: 10411000,
    },
    { name: "قرية بالي الساحل الشمالي", developer: "الشهاوي", price: 5200000 },
    {
      name: "سي شيل بلايا الساحل الشمالي",
      developer: "نيو جيزة",
      price: 10350000,
    },
    {
      name: "قرية وايت ساند الساحل الشمالي",
      developer: "جرين فالي",
      price: 13545000,
    },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-[#1E2460] text-white py-24 text-center">
        <h1 className="text-5xl font-bold mb-4">
          قرية فيستا مارينا الساحل الشمالي
        </h1>
        <p className="text-xl opacity-90 max-w-3xl mx-auto">
          تجربة سكنية بإطلالة مباشرة على البحر مع بنية متكاملة ومرافق ترفيهية
          وخدمات عالية الجودة.
        </p>
      </section>

      {/* Cash Advantages */}
      <section className="max-w-7xl mx-auto py-20 px-8">
        <h2 className="text-4xl font-bold mb-12 text-center">
          مميزات الدفع كاش
        </h2>
        <div className="grid md:grid-cols-4 gap-8">
          {["خصومات كبيرة", "أولوية في الحجز", "بدون فوائد", "استلام أسرع"].map(
            (item, i) => (
              <div
                key={i}
                className="p-8 rounded-3xl shadow-lg text-center bg-white"
              >
                <h3 className="text-xl font-bold">{item}</h3>
              </div>
            )
          )}
        </div>
      </section>

      {/* Numbers */}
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

      {/* Units */}
      <section className="max-w-7xl mx-auto py-24 px-8">
        <h2 className="text-4xl font-bold mb-12 text-center">
          الوحدات المتاحة
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {units.map((unit, idx) => (
            <div
              key={idx}
              className="rounded-3xl overflow-hidden shadow-lg bg-white"
            >
              <div className="h-56 bg-gray-300 flex items-center justify-center text-2xl font-bold">
                <img src={imgAsahl} alt="imgAsahl" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">
                  {unit.rooms} غرف - {unit.baths} حمام
                </h3>
                <p className="mb-1">{unit.area} m²</p>
                <p className="text-2xl font-bold text-green-600">
                  {unit.price.toLocaleString()} EGP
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

      {/* Project Description */}
      <section className="max-w-7xl mx-auto py-20 px-8">
        <h2 className="text-4xl font-bold mb-6 text-center">وصف المشروع</h2>
        <p className="text-gray-900 mb-4 text-center ">
          تقدم قرية فيستا مارينا الساحل تجربة سكنية بإطلالة مباشرة على البحر مع
          موقع حيوي وبنية متكاملة تشمل مسابح، مطاعم، أكوا بارك، ونوادي صحية
          ورياضية. تصميم حديث ومساحات متنوعة تبدأ من 70 متر مربع حتى 240 متر
          مربع.
        </p>
        <p className="text-gray-700 mb-4 text-center">
          الشركة المطورة: مجموعة التوفيقية للإنشاء والتعمير | موقع المشروع:
          الكيلو 111 الساحل الشمالي | أنواع الوحدات: شاليهات
        </p>
        <p className="text-gray-900 text-center">
          طرق السداد: دفعات تبدأ من 5% مع خطط تقسيط من 7 إلى 10 سنوات.
        </p>
      </section>

      {/* Services */}
      <section className="bg-gray-100 py-20">
        <h2 className="text-4xl font-bold mb-12 text-center ">خدمات المشروع</h2>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {[
            "حمامات سباحة",
            "أكوا بارك",
            "مسجد",
            "نادي صحي ورياضي",
            "حراسة وأمن",
            "مناطق لعب للأطفال",
            "مراكز صحية وصيدليات",
            "مرافق للشحن السيارات الكهربائية",
          ].map((service, i) => (
            <div
              key={i}
              className="p-6 bg-white shadow rounded-2xl text-center"
            >
              {service}
            </div>
          ))}
        </div>
      </section>

      {/* Similar Projects */}
      <section className="max-w-7xl mx-auto py-24 px-8">
        <h2 className="text-4xl font-bold mb-12 text-center">مشاريع مشابهة</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {similarProjects.map((proj, idx) => (
            <div
              key={idx}
              className="bg-white shadow rounded-3xl p-6 text-center"
            >
              <h3 className="text-xl font-bold mb-2">{proj.name}</h3>
              <p className="mb-2">{proj.developer}</p>
              <p className="text-green-600 font-bold">
                {proj.price.toLocaleString()} EGP
              </p>
              <button className="mt-4 w-full bg-[#1E2460] text-white py-3 rounded-xl hover:opacity-90">
                عرض المشروع
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1E2460] text-white py-20 text-center">
        <h2 className="text-4xl font-bold mb-6">مهتم بحجز وحدتك؟</h2>
        <Link to={"/bookingPage"}>
          <button className="bg-white text-[#1E2460] px-10 py-4 rounded-2xl font-bold text-lg">
            كلمنا الآن
          </button>
        </Link>
      </section>
    </div>
  );
}
