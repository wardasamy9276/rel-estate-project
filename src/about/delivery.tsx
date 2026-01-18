import { useState } from "react";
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

export default function DeliveryAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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

      {/* Accordion */}
      <div className="w-full max-w-4xl flex flex-col space-y-6">
        {deliverySteps.map((step, index) => (
          <div key={step.title} className="bg-white p-6 rounded-3xl shadow-xl">
            <button
              className="w-full flex flex-col md:flex-row items-center justify-between text-left"
              onClick={() => toggleAccordion(index)}
            >
              <div className="flex items-center space-x-4 md:space-x-6 mb-4 md:mb-0">
                {step.icon}
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                  {step.title}
                </h2>
              </div>
              <span className="text-3xl">
                {openIndex === index ? "−" : "+"}
              </span>
            </button>

            <div
              className={`overflow-hidden transition-all duration-500 ${
                openIndex === index ? "max-h-[500px] mt-4" : "max-h-0"
              }`}
            >
              <p className="text-lg text-gray-700">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
