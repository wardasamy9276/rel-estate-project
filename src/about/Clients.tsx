// import { FaMoneyBillWave, FaCalendarAlt } from "react-icons/fa";

// const clients = [
//   {
//     name: "سوديك",
//     logo: "/logos/sodic.png",
//     info: "شريك رئيسي في مشاريعنا الكبرى",
//   },
//   {
//     name: "Palm Hills",
//     logo: "/logos/palmhills.png",
//     info: "شريك رئيسي في مشاريعنا السكنية",
//   },
//   {
//     name: "Mountain View",
//     logo: "/logos/mountainview.png",
//     info: "خبرة كبيرة في السوق العقاري",
//   },
//   {
//     name: "EMAAR",
//     logo: "/logos/emaar.png",
//     info: "شريك رئيسي لمشاريع الفلل والكمباوند",
//   },
//   {
//     name: "طلعت مصطفى",
//     logo: "/logos/talaat.png",
//     info: "أحد أكبر المطورين في مصر",
//   },
// ];

// const paymentMethods = [
//   {
//     title: "الدفع كاش",
//     desc: "احصل على خصم مباشر على السعر + عروض حصرية للعملاء.",
//     color: "bg-[#FFD580] text-[#92400E]",
//     icon: <FaMoneyBillWave className="text-5xl mb-4" />,
//   },
//   {
//     title: "نظام الأقساط",
//     desc: "أقساط مرنة حسب مدة الدفع مع توضيح الفوائد والفترة الزمنية.",
//     color: "bg-[#A5D8FF] text-[#1E3A8A]",
//     icon: <FaCalendarAlt className="text-5xl mb-4" />,
//   },
// ];

// export default function ClientsAndPayments() {
//   return (
//     <section className="max-w-7xl mx-auto p-8 space-y-16">
//       {/* عنوان الصفحة */}
//       <h2 className="text-4xl font-extrabold text-center text-gray-900">
//         عملائنا وطرق الدفع
//       </h2>

//       {/* عملائنا */}
//       <div>
//         <h3 className="text-3xl font-semibold mb-8">عملائنا</h3>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
//           {clients.map((client) => (
//             <div
//               key={client.name}
//               className="bg-white p-6 rounded-3xl shadow-lg flex flex-col items-center text-center hover:scale-105 transition-transform"
//             >
//               <img
//                 src={client.logo}
//                 alt={client.name}
//                 className="max-h-20 object-contain mb-4"
//               />
//               <h4 className="text-xl font-bold mb-2">{client.name}</h4>
//               <p className="text-gray-700">{client.info}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* طرق الدفع */}
//       <div>
//         <h3 className="text-3xl font-semibold mb-8">طرق الدفع</h3>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//           {paymentMethods.map((p) => (
//             <div
//               key={p.title}
//               className={`p-10 rounded-3xl shadow-2xl flex flex-col items-center text-center ${p.color}`}
//             >
//               {p.icon}
//               <h3 className="text-3xl font-bold mb-4">{p.title}</h3>
//               <p className="text-lg">{p.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// import { FaMoneyBillWave, FaCalendarAlt, FaGift } from "react-icons/fa";

// // العملاء الجدد
// const clients = [
//   {
//     name: "العقارية المتحدة",
//     logo: "/logos/united.png",
//     info: "شريكنا في مشاريع الفلل الفاخرة",
//   },
//   {
//     name: "دار الهضبة",
//     logo: "/logos/hadaba.png",
//     info: "خبرة طويلة في السوق العقاري المصري",
//   },
//   {
//     name: "أبراج القاهرة",
//     logo: "/logos/cairotowers.png",
//     info: "متخصصون في الأبراج السكنية والتجارية",
//   },
//   {
//     name: "ريف النخيل",
//     logo: "/logos/rif.png",
//     info: "خبرة في المشاريع السكنية المتكاملة",
//   },
//   {
//     name: "الواحة للتطوير",
//     logo: "/logos/oasis.png",
//     info: "ننفذ مشاريع متكاملة بأسلوب عصري",
//   },
// ];

// // طرق الدفع الجديدة
// const paymentMethods = [
//   {
//     title: "الدفع كاش",
//     desc: "احصل على خصم مباشر على السعر + هدايا حصرية للعملاء عند الدفع نقدًا.",
//     color: "bg-[#FFEDD5] text-[#B45309]",
//     icon: <FaMoneyBillWave className="text-5xl mb-4" />,
//   },
//   {
//     title: "نظام الأقساط",
//     desc: "أقساط مرنة لمدة تصل إلى 36 شهرًا مع فوائد تنافسية وخطط دفع مريحة.",
//     color: "bg-[#DBEAFE] text-[#1E40AF]",
//     icon: <FaCalendarAlt className="text-5xl mb-4" />,
//   },
//   {
//     title: "عروض وخصومات",
//     desc: "عروض خاصة عند شراء أكثر من وحدة أو في مناسبات معينة، هدايا ومكافآت مميزة.",
//     color: "bg-[#E0F2FE] text-[#0369A1]",
//     icon: <FaGift className="text-5xl mb-4" />,
//   },
// ];

// export default function ClientsAndPayments() {
//   return (
//     <section className="max-w-7xl mx-auto p-8 space-y-16">
//       {/* عنوان الصفحة */}
//       <h2 className="text-4xl font-extrabold text-center text-gray-900">
//         عملائنا وطرق الدفع
//       </h2>

//       {/* عملائنا */}
//       <div>
//         <h3 className="text-3xl font-semibold mb-8">عملائنا</h3>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
//           {clients.map((client) => (
//             <div
//               key={client.name}
//               className="bg-white p-6 rounded-3xl shadow-lg flex flex-col items-center text-center hover:scale-105 transition-transform"
//             >
//               <img
//                 src={client.logo}
//                 alt={client.name}
//                 className="max-h-20 object-contain mb-4"
//               />
//               <h4 className="text-xl font-bold mb-2">{client.name}</h4>
//               <p className="text-gray-700">{client.info}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* طرق الدفع */}
//       <div>
//         <h3 className="text-3xl font-semibold mb-8">طرق الدفع</h3>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {paymentMethods.map((p) => (
//             <div
//               key={p.title}
//               className={`p-10 rounded-3xl shadow-2xl flex flex-col items-center text-center ${p.color}`}
//             >
//               {p.icon}
//               <h3 className="text-3xl font-bold mb-4">{p.title}</h3>
//               <p className="text-lg">{p.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import {
  FaBuilding,
  FaTools,
  FaTree,
  FaLightbulb,
  FaMapMarkedAlt,
} from "react-icons/fa";

const features = [
  {
    title: "تصميم عصري",
    desc: "مشاريعنا تتميز بتصاميم عصرية تناسب جميع الأذواق مع استغلال المساحات بأفضل شكل.",
    icon: <FaBuilding className="text-6xl text-orange-500 mb-4" />,
  },
  {
    title: "تطوير مستمر",
    desc: "نسعى لتطوير كل مشروع بما يتماشى مع أحدث المعايير الهندسية والتقنية.",
    icon: <FaTools className="text-6xl text-blue-500 mb-4" />,
  },
  {
    title: "مساحات خضراء",
    desc: "نوفر حدائق ومسطحات خضراء تضمن جودة حياة عالية للسكان.",
    icon: <FaTree className="text-6xl text-green-500 mb-4" />,
  },
  {
    title: "ابتكار مستمر",
    desc: "نبتكر حلولاً مبتكرة في تصميم الوحدات والخدمات لتلبية جميع احتياجات العملاء.",
    icon: <FaLightbulb className="text-6xl text-yellow-500 mb-4" />,
  },
  {
    title: "مواقع استراتيجية",
    desc: "جميع مشاريعنا تقع في مواقع استراتيجية توفر سهولة الوصول لجميع الخدمات والمواصلات.",
    icon: <FaMapMarkedAlt className="text-6xl text-purple-500 mb-4" />,
  },
];

export default function NewFeatures() {
  return (
    <section className="min-h-screen bg-gray-50 p-12 flex flex-col items-center space-y-16">
      <h1 className="text-5xl font-extrabold text-center text-gray-900">
        مميزات مشاريعنا
      </h1>
      <p className="max-w-3xl text-center text-lg text-gray-600">
        اكتشف كيف نرتقي بتجربة السكن والاستثمار في مشاريعنا الحديثة من خلال
        مجموعة من المميزات الفريدة.
      </p>

      <div className="flex flex-col space-y-12 w-full max-w-4xl">
        {features.map((f) => (
          <div
            key={f.title}
            className="bg-white p-10 rounded-3xl shadow-xl flex flex-col items-center text-center hover:scale-105 transition-transform"
          >
            {f.icon}
            <h2 className="text-3xl font-bold mb-4">{f.title}</h2>
            <p className="text-gray-700 text-lg">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
