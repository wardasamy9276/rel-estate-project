// src/pages/Booking.tsx
import React, { useState } from "react";

const Booking = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    place: "",
    date: "",
    time: "",
    advancePayment: 0,
  });

  const [submitted, setSubmitted] = useState(false);

  const places = [
    "كافيه الفجر",
    "مطعم النخبة",
    "سينما ستار",
    "مول المدينة",
    "مركز الابتكار",
    "منتجع الرويال",
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Booking Data:", formData);
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto p-8 space-y-16">
      {/* Hero */}
      <section className="bg-gradient-to-r from-green-400 to-blue-500 text-white rounded-lg p-12 text-center shadow-lg">
        <h1 className="text-5xl font-bold mb-4">احجز زيارتك الآن</h1>
        <p className="text-xl">
          اختر المكان والموعد وادفع مقدم لتأكيد حجزك بسهولة وأمان.
        </p>
      </section>

      {/* Booking Form */}
      <section className="bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">نموذج الحجز</h2>
        {!submitted ? (
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="flex flex-col">
              <label className="mb-2 font-semibold">الاسم</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="border rounded px-4 py-2"
                placeholder="أدخل اسمك"
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-2 font-semibold">رقم الهاتف</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="border rounded px-4 py-2"
                placeholder="أدخل رقم الهاتف"
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-2 font-semibold">اختر المكان</label>
              <select
                name="place"
                value={formData.place}
                onChange={handleChange}
                required
                className="border rounded px-4 py-2"
              >
                <option value="">-- اختر المكان --</option>
                {places.map((p, i) => (
                  <option key={i} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col flex-1">
                <label className="mb-2 font-semibold">اختر التاريخ</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="border rounded px-4 py-2"
                />
              </div>

              <div className="flex flex-col flex-1">
                <label className="mb-2 font-semibold">اختر الوقت</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="border rounded px-4 py-2"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="mb-2 font-semibold">المقدم (جنيه)</label>
              <input
                type="number"
                name="advancePayment"
                value={formData.advancePayment}
                onChange={handleChange}
                min={0}
                required
                className="border rounded px-4 py-2"
                placeholder="المبلغ المطلوب كدفعة مقدمة"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-500 text-white py-3 rounded font-bold hover:bg-green-600 transition"
            >
              احجز الآن
            </button>
          </form>
        ) : (
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">تم إرسال الحجز بنجاح!</h3>
            <p>شكراً لك، سيتم التواصل معك لتأكيد الحجز.</p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-6 bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600 transition"
            >
              أضف حجز آخر
            </button>
          </div>
        )}
      </section>

      {/* Summary / Optional: List of Bookings */}
      {/* يمكن إضافة قسم هنا لعرض الحجوزات السابقة */}
    </div>
  );
};

export default Booking;
