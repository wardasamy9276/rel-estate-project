import { MapPin, Building2, TrendingUp } from "lucide-react";

type Area = {
  id: number;
  name: string;
  description: string;
  avgPrice: string;
  types: string[];
};

const areas: Area[] = [
  {
    id: 1,
    name: "التجمع الخامس",
    description: "من أرقى مناطق القاهرة الجديدة وقريب من كل الخدمات",
    avgPrice: "من 1.5 مليون إلى 10 مليون",
    types: ["شقق", "فيلات", "مكاتب"],
  },
  {
    id: 2,
    name: "الشيخ زايد",
    description: "من أفضل مناطق الجيزة السكنية والاستثمارية",
    avgPrice: "من 1.8 مليون إلى 12 مليون",
    types: ["شقق", "فيلات", "تاون هاوس"],
  },
  {
    id: 3,
    name: "العاصمة الإدارية",
    description: "مدينة المستقبل وفرص استثمارية قوية",
    avgPrice: "من 900 ألف إلى 6 مليون",
    types: ["شقق", "مكاتب", "محلات"],
  },
  {
    id: 4,
    name: "الساحل الشمالي",
    description: "أفضل وجهة للمصايف والاستثمار السياحي",
    avgPrice: "من 2.5 مليون إلى 20 مليون",
    types: ["شاليهات", "فيلات"],
  },
  {
    id: 5,
    name: "6 أكتوبر",
    description: "مدينة متكاملة بأسعار متنوعة",
    avgPrice: "من 700 ألف إلى 5 مليون",
    types: ["شقق", "فيلات", "أراضي"],
  },
  {
    id: 6,
    name: "المعادي",
    description: "من أهدى وأقدم مناطق القاهرة الراقية",
    avgPrice: "من 1.2 مليون إلى 7 مليون",
    types: ["شقق", "فيلات"],
  },
];

export default function TopAreas() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-10">
        المناطق الأكثر طلبًا
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {areas.map((area) => (
          <div
            key={area.id}
            className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition"
          >
            <div className="flex items-center gap-2 mb-3 text-orange-500">
              <MapPin />
              <h2 className="text-xl font-bold">{area.name}</h2>
            </div>

            <p className="text-gray-600 mb-4">{area.description}</p>

            <div className="flex items-center gap-2 text-sm mb-2">
              <TrendingUp className="text-green-500" size={18} />
              <span>{area.avgPrice}</span>
            </div>

            <div className="flex items-center gap-2 text-sm mb-4">
              <Building2 className="text-blue-500" size={18} />
              <span>{area.types.join(" - ")}</span>
            </div>

            <button className="w-full py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition">
              عرض العقارات في المنطقة
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
