// import {
//   FaClipboardCheck,
//   FaTools,
//   FaHome,
//   FaTruck,
//   FaHandshake,
// } from "react-icons/fa";
// import { motion } from "framer-motion";

// const deliverySteps = [
//   {
//     title: "الفحص النهائي",
//     desc: "فريقنا يتأكد من جودة التشطيب، الكهرباء، المياه وجميع المرافق الأساسية.",
//     icon: <FaClipboardCheck className="text-8xl text-white mb-4" />,
//     bg: "bg-gradient-to-r from-blue-500 to-blue-700",
//   },
//   {
//     title: "التجهيزات",
//     desc: "التحقق من جميع التجهيزات والتشطيبات النهائية قبل التسليم.",
//     icon: <FaTools className="text-8xl text-white mb-4" />,
//     bg: "bg-gradient-to-r from-orange-500 to-orange-700",
//   },
//   {
//     title: "التسليم الفعلي",
//     desc: "تسليم المفاتيح والمستندات الرسمية للعميل بشكل سلس ومريح.",
//     icon: <FaHome className="text-8xl text-white mb-4" />,
//     bg: "bg-gradient-to-r from-green-500 to-green-700",
//   },
//   {
//     title: "الخدمات اللوجستية",
//     desc: "مساعدة العميل في نقل الأثاث وتجهيز الوحدة للسكن أو الاستثمار.",
//     icon: <FaTruck className="text-8xl text-white mb-4" />,
//     bg: "bg-gradient-to-r from-purple-500 to-purple-700",
//   },
//   {
//     title: "الدعم والمتابعة",
//     desc: "متابعة ما بعد التسليم لضمان راحة العميل واستفادته القصوى.",
//     icon: <FaHandshake className="text-8xl text-white mb-4" />,
//     bg: "bg-gradient-to-r from-yellow-400 to-yellow-600",
//   },
// ];

// export default function DeliveryInteractive() {
//   return (
//     <section className="min-h-screen flex flex-col items-center space-y-12 bg-gray-100 p-8">
//       <h1 className="text-5xl font-extrabold text-gray-900 text-center mb-8">
//         رحلة التسليم النهائي
//       </h1>

//       <div className="flex flex-col space-y-16 w-full max-w-6xl">
//         {deliverySteps.map((step, idx) => (
//           <motion.div
//             key={step.title}
//             className={`${step.bg} rounded-3xl p-12 text-white shadow-2xl flex flex-col md:flex-row items-center md:space-x-12`}
//             initial={{ opacity: 0, x: idx % 2 === 0 ? -100 : 100 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8 }}
//           >
//             <div className="flex-shrink-0">{step.icon}</div>
//             <div className="mt-4 md:mt-0">
//               <h2 className="text-3xl font-bold mb-4">{step.title}</h2>
//               <p className="text-lg mb-6">{step.desc}</p>
//               <button className="px-6 py-3 bg-white text-gray-800 font-bold rounded-full hover:bg-gray-200 transition">
//                 تواصل الآن
//               </button>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// }
import { useState } from "react";
import {
  FaClipboardCheck,
  FaTools,
  FaHome,
  FaTruck,
  FaHandshake,
} from "react-icons/fa";
import { motion } from "framer-motion";

const deliverySteps = [
  {
    title: "الفحص النهائي",
    desc: `في هذه المرحلة يقوم فريقنا المتخصص بفحص كل جزء من الوحدة. 
    يتم التأكد من جودة التشطيب، الكهرباء، المياه، التمديدات الداخلية، 
    الجدران، الأرضيات، والنوافذ. هذه الخطوة تضمن أن كل شيء يعمل بكفاءة 
    وأن الوحدة جاهزة لاستقبال العميل بأعلى معايير الجودة.`,
    icon: <FaClipboardCheck className="text-6xl text-white mb-4" />,
    color: "bg-blue-900",
  },
  {
    title: "التجهيزات والتشطيب",
    desc: `يتم التحقق من جميع التجهيزات النهائية مثل السباكة والكهرباء 
    والأرضيات والتشطيبات الداخلية. الفريق يراجع كل التفاصيل بعناية، 
    لضمان أن كل جزء من الوحدة مطابق للمواصفات المتفق عليها وأن العميل 
    سيستلم وحدة جاهزة تماماً بدون أي مشاكل.`,
    icon: <FaTools className="text-6xl text-white mb-4" />,
    color: "bg-orange-900",
  },
  {
    title: "التسليم الفعلي",
    desc: `تسليم المفاتيح والمستندات الرسمية للعميل بشكل سلس ومريح. 
    يتم تقديم شرح كامل للعميل عن الوحدة، مواقع المفاتيح، التعليمات 
    الخاصة بالتشغيل والصيانة، لضمان تجربة تسليم واضحة ومريحة.`,
    icon: <FaHome className="text-6xl text-white mb-4" />,
    color: "bg-green-900",
  },
  {
    title: "الخدمات اللوجستية",
    desc: `تقديم الدعم للعميل في نقل الأثاث وترتيب الوحدة للسكن أو الاستثمار. 
    يشمل ذلك تنسيق النقل، التأكد من وصول الأثاث بأمان، وترتيب الأجزاء 
    الأساسية للوحدة لضمان راحة العميل منذ اللحظة الأولى.`,
    icon: <FaTruck className="text-6xl text-white mb-4" />,
    color: "bg-purple-900",
  },
  {
    title: "الدعم والمتابعة",
    desc: `متابعة ما بعد التسليم لضمان راحة العميل واستفادته القصوى من الوحدة. 
    الفريق يتابع جميع الملاحظات، يقدم حلول لأي مشكلة تظهر، ويضمن رضا 
    العميل الكامل بعد فترة من الاستلام.`,
    icon: <FaHandshake className="text-6xl text-white mb-4" />,
    color: "bg-yellow-900",
  },
];

export default function DeliveryDetailed() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <section className="min-h-screen bg-gray-100 p-12 flex flex-col items-center">
      <h1 className="text-5xl font-extrabold mb-8 text-center">
        رحلة التسليم التفصيلية
      </h1>

      <div className="relative w-full max-w-6xl">
        {/* الخط العمودي */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-300"></div>

        {/* Steps */}
        <div className="flex flex-col space-y-16">
          {deliverySteps.map((step, idx) => (
            <motion.div
              key={step.title}
              className={`relative w-full flex ${
                idx % 2 === 0 ? "justify-start" : "justify-end"
              }`}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div
                className={`${step.color} rounded-3xl shadow-2xl w-full md:w-3/5 p-8 cursor-pointer hover:scale-105 transition-transform`}
                onClick={() => setActiveStep(idx === activeStep ? null : idx)}
              >
                <div className="flex flex-col items-center text-center text-white">
                  {step.icon}
                  <h2 className="text-3xl font-bold mt-4">{step.title}</h2>
                  <p className="mt-4 text-lg">{step.desc}</p>

                  {/* Details CTA */}
                  {activeStep === idx && (
                    <motion.div
                      className="mt-6 bg-white text-gray-800 p-6 rounded-xl shadow-md"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="text-lg">{step.desc}</p>
                      <button className="mt-4 px-6 py-2 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition">
                        تواصل الآن
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
