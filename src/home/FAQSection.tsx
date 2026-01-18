import BackBoutton from "@/properties/BackBoutton";
import icon from "../assets/Deleted/Masked Icon.svg";

import {
  Search,
  ShieldCheck,
  Users,
  Smartphone,
  MapPin,
  CalendarCheck,
  CreditCard,
  Info,
} from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
  {
    icon: Search,
    question: "كيف أبحث بسهولة عن العقار المناسب؟",
    answer:
      "يمكنك استخدام نظام البحث المتقدم مع فلاتر ذكية لتحديد المحافظة، نوع العقار، السعر، والمميزات المطلوبة.",
  },
  {
    icon: ShieldCheck,
    question: "هل العقارات على المنصة موثوقة؟",
    answer:
      "نعم، جميع العقارات يتم التحقق منها بدقة لضمان المصداقية ومنع أي محاولات احتيال.",
  },
];

export default function FAQSection() {
  return (
    <div className="w-full py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        {/* العنوان */}
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          عقارات مختارة بعناية من أرقى المشاريع العقارية في مصر
        </h2>

        {/* قائمة FAQ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {faqs.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition flex flex-col sm:flex-row gap-4 sm:gap-6 items-center sm:items-start text-center sm:text-left"
              >
                {/* أيقونة */}
                <div className="p-3 bg-orange-100 rounded-full text-orange-600 flex justify-center items-center w-12 h-12 sm:w-14 sm:h-14">
                  <Icon size={24} />
                </div>

                {/* السؤال والجواب */}
                <div>
                  <h3 className="font-bold text-lg sm:text-xl mb-2">
                    {item.question}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <Link to={"/faqPage"}>
          <BackBoutton
            className="bg-orange-300 w-full mt-10
           text-orange-600 border-orange-300
            hover:bg-orange-200 text-white text-3xl font-bold py-2 px-3"
            title="عرض المزيد من الأسئلة الشائعة"
            icon={icon}
          />
        </Link>
      </div>
    </div>
  );
}
