const plans = [
  {
    id: 1,
    title: "الخطة الاقتصادية",
    downPayment: "10%",
    years: "5 سنوات",
    monthly: "5,000 جنيه",
    features: ["أقل مقدم", "إجراءات سهلة", "بدون فوائد", "مناسب للشباب"],
    popular: false,
  },
  {
    id: 2,
    title: "الخطة الذهبية",
    downPayment: "20%",
    years: "8 سنوات",
    monthly: "4,000 جنيه",
    features: ["أكثر خطة طلبًا", "قسط مريح", "بدون فوائد", "مرونة في السداد"],
    popular: true,
  },
  {
    id: 3,
    title: "الخطة المميزة",
    downPayment: "30%",
    years: "10 سنوات",
    monthly: "3,200 جنيه",
    features: [
      "أطول مدة سداد",
      "أقل قسط شهري",
      "أولوية في الحجز",
      "خصومات خاصة",
    ],
    popular: false,
  },
];

export default function InstallmentPlans() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      {/* العنوان */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">أنظمة التقسيط</h1>
        <p className="text-gray-600 text-lg">
          اختر نظام التقسيط المناسب لك واحجز وحدتك الآن بسهولة
        </p>
      </div>

      {/* الكروت */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`relative bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center border-2 transition hover:scale-105
              ${plan.popular ? "border-orange-500" : "border-transparent"}`}
          >
            {plan.popular && (
              <span className="absolute -top-4 bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                الأكثر اختيارًا
              </span>
            )}

            <h2 className="text-2xl font-bold mb-4">{plan.title}</h2>

            <div className="mb-6 space-y-2">
              <p>
                <span className="font-semibold">المقدم:</span>{" "}
                {plan.downPayment}
              </p>
              <p>
                <span className="font-semibold">مدة السداد:</span> {plan.years}
              </p>
              <p className="text-orange-500 text-xl font-bold">
                {plan.monthly} / شهر
              </p>
            </div>

            <ul className="mb-6 space-y-2 text-gray-600">
              {plan.features.map((f, idx) => (
                <li key={idx}>✔ {f}</li>
              ))}
            </ul>

            <button
              className="mt-auto w-full py-3 bg-orange-500 text-white font-bold rounded-lg hover:bg-orange-600 transition"
              onClick={() => alert("سيتم تحويلك لصفحة الحجز")}
            >
              قدّم طلب
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
