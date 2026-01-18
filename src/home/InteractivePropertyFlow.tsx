const properties = [
  {
    id: 1,
    title: "فيلا فاخرة في القاهرة الجديدة",
    location: "القاهرة الجديدة",
    price: "5,000,000 جنيه",
    description:
      "هذه الفيلا تحتوي على كافة الخدمات الأساسية والترفيهية. تصميم عصري ومساحات واسعة. تحتوي على مسبح خاص، جراج، تراس مطل على الحديقة.",
    features: ["مسبح", "جراج", "تراس", "واي فاي", "أمن", "مصعد"],
  },
  {
    id: 2,
    title: "شقة مودرن في مدينة نصر",
    location: "مدينة نصر",
    price: "1,200,000 جنيه",
    description:
      "شقة عائلية حديثة، قريبة من المواصلات والخدمات، تصميم داخلي عصري ومريح. مثالية للعائلات الصغيرة أو الشباب.",
    features: ["أمن", "مصعد", "تراس", "واي فاي"],
  },
  {
    id: 3,
    title: "دوبلكس في الرحاب",
    location: "الرحاب",
    price: "4,200,000 جنيه",
    description:
      "دوبلكس رائع بمساحات واسعة وإضاءة طبيعية. يحتوي على حديقة خاصة وجراج وتراس مميز. تصميم عصري يناسب العائلة.",
    features: ["حديقة", "جراج", "تراس", "واي فاي"],
  },
];

export default function PropertyTextFocus() {
  return (
    <div className="w-full bg-gray-100 min-h-screen p-10 flex flex-col  gap-12">
      <h1 className="text-4xl font-bold text-center mb-8">جميع العقارات</h1>
      {properties.map((p) => (
        <div
          key={p.id}
          className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl 
          text-center transition-shadow duration-300"
        >
          <h2 className="text-3xl font-bold mb-2">{p.title}</h2>
          <p className="text-gray-600 mb-1 font-semibold">{p.location}</p>
          <p className="text-orange-500 font-bold mb-4">{p.price}</p>
          <p className="text-gray-700 mb-4 leading-relaxed">{p.description}</p>
          <div className="flex flex-wrap gap-2">
            {p.features.map((f) => (
              <span
                key={f}
                className="px-3 py-1 bg-orange-200 text-orange-700 rounded-full text-sm"
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
