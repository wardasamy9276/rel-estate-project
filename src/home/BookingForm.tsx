import { useState } from "react";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    propertyType: "",
    date: "",
    duration: "",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Booking Data:", formData);
    setSubmitted(true);

    // بعد الإرسال نخفي Notes
    setFormData({ ...formData, notes: "" });

    // Refresh الصفحة بعد 3 ثواني
    setTimeout(() => {
      window.location.reload();
    }, 1000); // 3000ms = 3 ثواني
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-2xl flex flex-col gap-5"
      >
        <h2 className="text-3xl font-bold text-center mb-4">حجز عقار</h2>

        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="الاسم الكامل"
          className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
          required
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="البريد الإلكتروني"
          className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
          required
        />

        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="رقم الهاتف"
          className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
          required
        />

        <select
          name="propertyType"
          value={formData.propertyType}
          onChange={handleChange}
          className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
          required
        >
          <option value="">اختر نوع العقار</option>
          <option value="فيلا">فيلا</option>
          <option value="شقة">شقة</option>
          <option value="دوبلكس">دوبلكس</option>
        </select>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
          required
        />

        <input
          type="number"
          name="duration"
          value={formData.duration}
          onChange={handleChange}
          placeholder="مدة الإقامة (أيام)"
          className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
          required
        />

        <button
          type="submit"
          className="mt-4 py-3 bg-orange-500 text-white font-bold rounded-lg hover:bg-orange-600 transition"
        >
          حجز الآن
        </button>

        {submitted && (
          <p className="mt-4 text-green-600 font-semibold text-center">
            تم إرسال بيانات الحجز بنجاح!
          </p>
        )}
      </form>
    </div>
  );
}
