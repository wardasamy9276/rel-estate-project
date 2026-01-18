import { useState } from "react";
import { motion } from "framer-motion";

export default function BookingPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    project: "",
    paymentType: "",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking Data:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      project: "",
      paymentType: "",
      notes: "",
    });
  };

  return (
    <div className="w-full">
      {/* HERO */}
      <section
        className="relative h-[80vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
      >
        <div className="bg-black bg-opacity-50 p-12 rounded-3xl text-center text-white max-w-3xl">
          <h1 className="text-6xl font-bold mb-4">احجز وحدتك الآن</h1>
          <p className="text-2xl opacity-90">
            املأ البيانات وسيقوم فريقنا بالتواصل معك فوراً
          </p>
        </div>
      </section>

      {/* أرقام وإنجازات */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h2 className="text-5xl font-bold mb-6">أرقام نفتخر بها</h2>
          <p className="text-gray-600 mb-16 text-xl">
            مسيرة مليئة بالنجاحات في مجال التطوير العقاري
          </p>

          <div className="grid md:grid-cols-4 gap-12">
            <div className="bg-white p-12 rounded-3xl shadow-xl">
              <h3 className="text-5xl font-bold text-orange-500 mb-4">+120</h3>
              <p className="text-gray-600 text-lg">مشروع تم تنفيذه</p>
            </div>
            <div className="bg-white p-12 rounded-3xl shadow-xl">
              <h3 className="text-5xl font-bold text-orange-500 mb-4">+15</h3>
              <p className="text-gray-600 text-lg">سنة خبرة</p>
            </div>
            <div className="bg-white p-12 rounded-3xl shadow-xl">
              <h3 className="text-5xl font-bold text-orange-500 mb-4">+50</h3>
              <p className="text-gray-600 text-lg">عميل استراتيجي</p>
            </div>
            <div className="bg-white p-12 rounded-3xl shadow-xl">
              <h3 className="text-5xl font-bold text-orange-500 mb-4">100%</h3>
              <p className="text-gray-600 text-lg">التزام بالتسليم</p>
            </div>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="max-w-6xl mx-auto py-24 px-8 grid md:grid-cols-2 gap-16">
        <motion.div
          className="bg-white shadow-xl rounded-3xl p-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-8 text-center">نموذج الحجز</h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <input
              type="text"
              name="fullName"
              placeholder="الاسم بالكامل"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full p-4 border rounded-xl outline-none focus:border-orange-500"
            />
            <input
              type="tel"
              name="phone"
              placeholder="رقم الموبايل"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full p-4 border rounded-xl outline-none focus:border-orange-500"
            />
            <input
              type="email"
              name="email"
              placeholder="البريد الإلكتروني"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-4 border rounded-xl outline-none focus:border-orange-500"
            />
            <input
              type="text"
              name="project"
              placeholder="اسم المشروع / الوحدة"
              value={formData.project}
              onChange={handleChange}
              required
              className="w-full p-4 border rounded-xl outline-none focus:border-orange-500"
            />
            <select
              name="paymentType"
              value={formData.paymentType}
              onChange={handleChange}
              required
              className="w-full p-4 border rounded-xl outline-none focus:border-orange-500"
            >
              <option value="">اختر طريقة الدفع</option>
              <option value="كاش">كاش</option>
              <option value="تقسيط">تقسيط</option>
            </select>
            <textarea
              name="notes"
              rows="4"
              placeholder="ملاحظات إضافية"
              value={formData.notes}
              onChange={handleChange}
              className="w-full p-4 border rounded-xl outline-none focus:border-orange-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-4 rounded-xl text-lg hover:bg-orange-600 transition"
            >
              إرسال طلب الحجز
            </button>

            {submitted && (
              <p className="mt-4 text-green-600 font-semibold text-center">
                تم إرسال بيانات الحجز بنجاح!
              </p>
            )}
          </form>
        </motion.div>

        {/* Contact Cards */}
        <div className="flex flex-col justify-center gap-8">
          <motion.div
            className="bg-gray-100 p-10 rounded-3xl text-center shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            <h3 className="text-xl font-bold mb-2">📞 اتصل بنا</h3>
            <p>01040381899</p>
          </motion.div>

          <motion.div
            className="bg-gray-100 p-10 rounded-3xl text-center shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            <h3 className="text-xl font-bold mb-2">💬 واتساب</h3>
            <p>01000000000</p>
          </motion.div>

          <motion.div
            className="bg-gray-100 p-10 rounded-3xl text-center shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            <h3 className="text-xl font-bold mb-2">📍 العنوان</h3>
            <p>القاهرة - التجمع الخامس</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
