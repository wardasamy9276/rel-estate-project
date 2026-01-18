// src/pages/PremiumPlaces.tsx

const PremiumPlaces = () => {
  return (
    <div className="space-y-20">
      {/* Hero */}
      <section className="h-[400px] bg-gray-200 flex items-center justify-center">
        <h1 className="text-5xl font-bold">اكتشف أرقى وأحدث الأماكن</h1>
      </section>

      {/* Why Premium */}
      <section className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl mb-8">لماذا تختار الحياة الراقية؟</h2>
        <div className="grid grid-cols-4 gap-6">
          <div className="p-6 border rounded">تصميم حديث</div>
          <div className="p-6 border rounded">مواقع مميزة</div>
          <div className="p-6 border rounded">خدمات ذكية</div>
          <div className="p-6 border rounded">أمن وخصوصية عالية</div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="max-w-6xl mx-auto">
        <h2 className="text-3xl mb-8">أبرز الأماكن</h2>
        <div className="grid grid-cols-3 gap-6">
          <div className="border p-4 rounded">مشروع 1</div>
          <div className="border p-4 rounded">مشروع 2</div>
          <div className="border p-4 rounded">مشروع 3</div>
        </div>
      </section>

      {/* Areas */}
      <section className="bg-gray-50 p-16 text-center">
        <h2 className="text-3xl mb-8">استكشف حسب المنطقة</h2>
        <div className="flex justify-center gap-6">
          <div className="border p-6 rounded">القاهرة الجديدة</div>
          <div className="border p-6 rounded">العاصمة الجديدة</div>
          <div className="border p-6 rounded">الساحل الشمالي</div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-black text-white p-20 text-center">
        <h2 className="text-4xl mb-6">ابدأ حياتك الراقية الآن</h2>
        <button className="bg-white text-black px-8 py-4 rounded">
          احجز زيارة
        </button>
      </section>
    </div>
  );
};

export default PremiumPlaces;
