export default function Booking() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-[#1E2460] text-white py-24 text-center">
        <h1 className="text-5xl font-bold mb-4">احجز وحدتك الآن</h1>
        <p className="text-xl opacity-90">
          املأ البيانات وسيقوم فريق المبيعات بالتواصل معك فوراً
        </p>
      </section>

      {/* Form */}
      <section className="max-w-6xl mx-auto py-24 px-8 grid md:grid-cols-2 gap-16">
        {/* النموذج */}
        <div className="bg-white shadow-xl rounded-3xl p-10">
          <h2 className="text-3xl font-bold mb-8">بيانات الحجز</h2>

          <form className="space-y-6">
            <input
              type="text"
              placeholder="الاسم بالكامل"
              className="w-full p-4 border rounded-xl outline-none focus:border-[#1E2460]"
            />

            <input
              type="tel"
              placeholder="رقم الموبايل"
              className="w-full p-4 border rounded-xl outline-none focus:border-[#1E2460]"
            />

            <input
              type="email"
              placeholder="البريد الإلكتروني"
              className="w-full p-4 border rounded-xl outline-none focus:border-[#1E2460]"
            />

            <input
              type="text"
              placeholder="اسم المشروع"
              className="w-full p-4 border rounded-xl outline-none focus:border-[#1E2460]"
            />

            <select className="w-full p-4 border rounded-xl outline-none focus:border-[#1E2460]">
              <option>اختر نوع الدفع</option>
              <option>كاش</option>
              <option>تقسيط</option>
            </select>

            <textarea
              rows="4"
              placeholder="ملاحظات أو استفسار"
              className="w-full p-4 border rounded-xl outline-none focus:border-[#1E2460]"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-[#1E2460] text-white py-4 rounded-xl text-lg hover:opacity-90"
            >
              إرسال طلب الحجز
            </button>
          </form>
        </div>

        {/* بيانات التواصل */}
        <div className="flex flex-col justify-center gap-8">
          <div className="bg-gray-100 p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-2">📞 اتصل بنا</h3>
            <p>01040381899</p>
          </div>

          <div className="bg-gray-100 p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-2">💬 واتساب</h3>
            <p>01040381899</p>
          </div>

          <div className="bg-gray-100 p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-2">📍 العنوان</h3>
            <p>القاهرة - التجمع الخامس</p>
          </div>
        </div>
      </section>
    </div>
  );
}
