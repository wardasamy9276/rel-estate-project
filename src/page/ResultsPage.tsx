import { useLocation, Link } from "react-router-dom";
import imgs from "../assets/Imges.jpg";

interface Property {
  id: number;
  name: string;
  type: string;
  status: string;
  province: string;
  compound: string;
  features: string[];
  price: string;
  image: string;
}

export default function ResultsPage() {
  const location = useLocation();
  const searchData = location.state;

  // بيانات وهمية للعقارات
  const properties: Property[] = [
    {
      id: 1,
      name: "فيلا فاخرة بالتجمع الخامس",
      type: "فلل",
      status: "جاهز",
      province: "التجمع الخامس",
      compound: "كمبوند الحياة",
      features: ["مسبح", "حديقة", "نادي اجتماعي"],
      price: "5,500,000 جنيه",
      image: imgs,
    },
    {
      id: 2,
      name: "شقة مودرن بالشيخ زايد",
      type: "شقق",
      status: "تحت الإنشاء",
      province: "الشيخ زايد",
      compound: "كمبوند الزهراء",
      features: ["مصعد", "أمن", "موقف سيارات"],
      price: "2,000,000 جنيه",
      image: imgs,
    },
    {
      id: 3,
      name: "أرض استثمارية بالقاهرة الجديدة",
      type: "أراضي",
      status: "جاهز",
      province: "التجمع الأول",
      compound: "أرض مفتوحة",
      features: [],
      price: "3,000,000 جنيه",
      image: imgs,
    },
  ];

  return (
    <div className="p-10 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">نتائج البحث</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((prop) => (
          <div
            key={prop.id}
            className="bg-white shadow rounded-lg overflow-hidden"
          >
            <img
              src={prop.image}
              alt={prop.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="font-bold text-lg mb-2">{prop.name}</h2>
              <p>
                <strong>النوع:</strong> {prop.type}
              </p>
              <p>
                <strong>الحالة:</strong> {prop.status}
              </p>
              <p>
                <strong>المحافظة:</strong> {prop.province}
              </p>
              <p>
                <strong>الكمبوند:</strong> {prop.compound}
              </p>
              <p>
                <strong>المميزات:</strong>{" "}
                {prop.features.length > 0
                  ? prop.features.join(", ")
                  : "لا توجد مميزات"}
              </p>
              <p className="font-bold mt-2">
                <strong>السعر:</strong> {prop.price}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <Link to="/cash">
          <button className="px-6 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition">
            تعديل البحث
          </button>
        </Link>
      </div>
    </div>
  );
}
