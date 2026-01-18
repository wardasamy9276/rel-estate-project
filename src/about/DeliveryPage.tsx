import {
  FaClipboardCheck,
  FaTools,
  FaTruck,
  FaHome,
  FaHandshake,
} from "react-icons/fa";

const deliverySteps = [
  {
    title: "الفحص النهائي",
    desc: "فريقنا يقوم بتفقد الوحدة بشكل كامل لضمان الجودة والتشطيب على أعلى مستوى.",
    icon: <FaClipboardCheck className="text-6xl text-blue-500 mb-4" />,
  },
  {
    title: "التجهيزات والتشطيب",
    desc: "التأكد من جاهزية المرافق والكهرباء والمياه والتشطيبات النهائية لكل وحدة.",
    icon: <FaTools className="text-6xl text-orange-500 mb-4" />,
  },
  {
    title: "التسليم الفعلي",
    desc: "نقوم بتسليم المفاتيح والمستندات الرسمية للعميل بعد التحقق من جميع التفاصيل.",
    icon: <FaHome className="text-6xl text-green-500 mb-4" />,
  },
  {
    title: "الخدمات اللوجستية",
    desc: "نساعد العميل على نقل الأثاث وتجهيز الوحدة للإقامة أو الاستثمار بسهولة.",
    icon: <FaTruck className="text-6xl text-purple-500 mb-4" />,
  },
  {
    title: "الدعم والمتابعة",
    desc: "بعد التسليم نقدم دعمًا مستمرًا للعميل لضمان راحته واستفادته القصوى من الوحدة.",
    icon: <FaHandshake className="text-6xl text-yellow-500 mb-4" />,
  },
];

export default function DeliveryPage() {
  return (
    <section className="min-h-screen bg-gray-50 p-12 flex flex-col items-center space-y-16">
      {/* العنوان الرئيسي */}
      <h1 className="text-5xl font-extrabold text-center text-gray-900">
        مراحل التسليم النهائي
      </h1>
      <p className="max-w-3xl text-center text-lg text-gray-600">
        نقدم لعملائنا تجربة تسليم سلسة وموثوقة، لضمان حصولهم على وحداتهم بأعلى
        جودة وخدمات متكاملة.
      </p>

      {/* خطوات التسليم */}
      <div className="flex flex-col space-y-12 w-full max-w-4xl">
        {deliverySteps.map((step) => (
          <div
            key={step.title}
            className="bg-white p-10 rounded-3xl shadow-xl flex flex-col items-center text-center hover:scale-105 transition-transform"
          >
            {step.icon}
            <h2 className="text-3xl font-bold mb-4">{step.title}</h2>
            <p className="text-gray-700 text-lg">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
