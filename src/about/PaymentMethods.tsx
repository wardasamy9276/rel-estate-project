import { useState } from "react";
import { motion } from "framer-motion";
import { FaMoneyBillWave, FaCalendarAlt } from "react-icons/fa";

// العملاء
const clients = [
  { name: "سوديك", logo: "/logos/sodic.png" },
  { name: "Palm Hills", logo: "/logos/palmhills.png" },
  { name: "Mountain View", logo: "/logos/mountainview.png" },
  { name: "EMAAR", logo: "/logos/emaar.png" },
  { name: "طلعت مصطفى", logo: "/logos/talaat.png" },
];

// طرق الدفع مع الألوان المخصصة
const paymentMethods = [
  {
    title: "الدفع كاش",
    desc: "خصم مباشر على السعر + عروض حصرية للعملاء",
    color: "bg-[#eec41e21] text-[#92400E]",
    icon: <FaMoneyBillWave className="text-4xl mb-4" />,
  },
  {
    title: "نظام الأقساط",
    desc: "أقساط مرنة حسب مدة الدفع مع توضيح الفوائد والفترة الزمنية",
    color: "bg-[#bfdbfe26] text-[#8a491e]",
    icon: <FaCalendarAlt className="text-4xl mb-4" />,
  },
];

export default function PaymentPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="max-w-7xl mx-auto p-8 space-y-16">
      {/* عنوان الصفحة */}
      <h2 className="text-4xl font-extrabold text-center  text-gray-900">
        عملائنا وطرق الدفع
      </h2>

      {/* قسم العملاء: Carousel */}
      <div className="overflow-x-auto py-4 flex justify-center">
        <div className="flex gap-6">
          {clients.map((client, i) => (
            <motion.div
              key={client.name}
              className="min-w-[180px] bg-white p-6 rounded-3xl shadow-lg flex items-center justify-center cursor-pointer hover:scale-110 hover:shadow-2xl transition-transform duration-500"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 120 }}
            >
              <img
                src={client.logo}
                alt={client.name}
                className="max-h-20 object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* طرق الدفع */}
      <div className="flex flex-col md:flex-row gap-8">
        {paymentMethods.map((p, idx) => (
          <motion.div
            key={p.title}
            className={`flex-1 p-10 rounded-3xl shadow-2xl 
              cursor-pointer border-2 ${
                activeTab === idx
                  ? "border-gray-900 scale-105"
                  : "border-transparent"
              } ${p.color} flex flex-col items-center text-center`}
            onClick={() => setActiveTab(idx)}
            whileHover={{ scale: 1.08 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {p.icon}
            <h3 className="text-3xl font-bold mb-4">{p.title}</h3>
            <p className="text-lg">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
