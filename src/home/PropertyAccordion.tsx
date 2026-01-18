// }

import { useState } from "react";
import {
  FaSwimmingPool,
  FaDumbbell,
  FaCar,
  FaShieldAlt,
  FaUtensils,
  FaWifi,
  FaTree,
  FaStar,
} from "react-icons/fa";

const properties = [
  {
    id: 1,
    title: "فيلا فاخرة",
    location: "القاهرة الجديدة",
    description:
      "كمبوند فاخر يحتوي على جميع الخدمات الأساسية والترفيهية بموقع مميز. الفيلا مجهزة بمسبح خاص، جيم، حديقة واسعة، جراج واسع، أمن على مدار الساعة، مصعد حديث، نادي اجتماعي، وتراس رائع لإطلالة ساحرة.",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      "https://images.unsplash.com/photo-1599423300746-b62533397364",
    ],
    features: ["مسبح", "جيم", "حديقة", "جراج", "أمن", "مصعد", "نادي", "تراس"],
  },
  {
    id: 2,
    title: "شقة مودرن",
    location: "مدينة نصر",
    description:
      "شقة حديثة قريبة من المواصلات والخدمات، مناسبة للعائلات الصغيرة. الشقة تتضمن أمن، مصعد، جراج، واي فاي، وتراس جميل للاستجمام.",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267.jpg",
    ],
    features: ["أمن", "مصعد", "جراج", "قريب من المترو", "واي فاي", "تراس"],
  },
  {
    id: 3,
    title: "شقة مفروشة",
    location: "المعادي",
    description:
      "شقة مفروشة بالكامل، تقع في موقع هادئ وقريب من الخدمات. تحتوي على جميع وسائل الراحة مثل تكييف، مصعد، أمن، واي فاي، وتراس للاستمتاع بالهواء الطلق.",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267.jpg",
    ],
    features: ["أمن", "مصعد", "جراج", "واي فاي", "تكييف", "تراس"],
  },
];

function BigFeatureTag({ feature }: { feature: string }) {
  const iconsMap: Record<string, JSX.Element> = {
    مسبح: <FaSwimmingPool className="text-blue-500 text-2xl" />,
    جيم: <FaDumbbell className="text-gray-700 text-2xl" />,
    حديقة: <FaTree className="text-green-500 text-2xl" />,
    جراج: <FaCar className="text-gray-800 text-2xl" />,
    أمن: <FaShieldAlt className="text-red-500 text-2xl" />,
    "واي فاي": <FaWifi className="text-blue-600 text-2xl" />,
    "غرفة طعام": <FaUtensils className="text-orange-500 text-2xl" />,
    نادي: <FaDumbbell className="text-purple-500 text-2xl" />,
    تراس: <FaStar className="text-yellow-400 text-2xl" />,
    مصعد: <FaStar className="text-gray-400 text-2xl" />,
  };

  return (
    <div className="flex flex-col items-center bg-orange-100 p-4 rounded-xl w-24 shadow-md">
      {iconsMap[feature] || <FaStar className="text-gray-300 text-2xl" />}
      <span className="mt-2 text-sm font-semibold text-orange-700 text-center">
        {feature}
      </span>
    </div>
  );
}

export default function PropertyAccordion() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleAccordion = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-4 sm:p-6">
      <h2 className="text-3xl font-bold mb-8 text-center">جميع العقارات</h2>
      <div className="flex flex-col gap-6">
        {properties.map((property) => (
          <div
            key={property.id}
            className="border rounded-xl overflow-hidden shadow-lg"
          >
            {/* Header */}
            <button
              className="w-full p-4 bg-gray-100 flex flex-col sm:flex-row justify-center sm:justify-between items-center font-semibold hover:bg-gray-200 transition"
              onClick={() => toggleAccordion(property.id)}
            >
              <span className="text-center sm:text-left mb-2 sm:mb-0">
                {property.title} - {property.location}
              </span>
              <span className="text-2xl">
                {openId === property.id ? "−" : "+"}
              </span>
            </button>

            {/* Content */}
            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                openId === property.id ? "max-h-[2000px] p-6" : "max-h-0 p-0"
              }`}
            >
              {/* Description */}
              <p className="mb-6 text-gray-700 text-base text-center sm:text-justify leading-relaxed">
                {property.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-4 mb-6 justify-center">
                {property.features.map((f) => (
                  <BigFeatureTag key={f} feature={f} />
                ))}
              </div>

              {/* Images */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {property.images.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={property.title}
                    className="w-full h-48 object-cover rounded-xl transform transition duration-300 hover:scale-105"
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
