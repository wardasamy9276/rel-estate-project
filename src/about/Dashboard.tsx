import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// تسجيل Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// بيانات تجريبية
const statsData = [
  { title: "إجمالي العقارات", value: 128 },
  { title: "الوحدات المحجوزة", value: 74 },
  { title: "المشروعات الجديدة", value: 12 },
  { title: "الإيرادات (جنيه)", value: 5320000 },
];

const bookingsData = [
  {
    id: 1,
    name: "أحمد علي",
    property: "فيلا فاخرة",
    date: "2026-01-10",
    status: "مؤكد",
    price: 5000000,
  },
  {
    id: 2,
    name: "سارة محمد",
    property: "شقة مودرن",
    date: "2026-01-12",
    status: "معلق",
    price: 1200000,
  },
  {
    id: 3,
    name: "محمد حسن",
    property: "دوبلكس",
    date: "2026-01-15",
    status: "ملغي",
    price: 4200000,
  },
  {
    id: 4,
    name: "ليلى سمير",
    property: "فيلا بحر",
    date: "2026-01-18",
    status: "مؤكد",
    price: 9000000,
  },
];

const propertiesData = [
  {
    id: 1,
    name: "فيلا فاخرة",
    type: "فيلا",
    location: "القاهرة الجديدة",
    price: 5000000,
    status: "متاحة",
  },
  {
    id: 2,
    name: "شقة مودرن",
    type: "شقة",
    location: "مدينة نصر",
    price: 1200000,
    status: "محجوزة",
  },
  {
    id: 3,
    name: "دوبلكس",
    type: "دوبلكس",
    location: "الرحاب",
    price: 4200000,
    status: "متاحة",
  },
  {
    id: 4,
    name: "فيلا بحر",
    type: "فيلا",
    location: "الساحل الشمالي",
    price: 9000000,
    status: "محجوزة",
  },
];

const socialLinks = [
  { icon: <FaFacebookF />, name: "Facebook", href: "#" },
  { icon: <FaTwitter />, name: "Twitter", href: "#" },
  { icon: <FaInstagram />, name: "Instagram", href: "#" },
  { icon: <FaLinkedinIn />, name: "LinkedIn", href: "#" },
];

export default function AdminDashboard() {
  // بيانات الرسم البياني للمشاريع
  const chartData = {
    labels: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو"],
    datasets: [
      {
        label: "عدد الحجوزات",
        data: [12, 19, 8, 15, 20, 10],
        backgroundColor: "#f97316",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-5xl font-bold mb-12 text-center">
        لوحة تحكم الإدارة
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        {statsData.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl p-10 shadow-xl flex flex-col items-center justify-center text-center hover:scale-105 transition"
          >
            <p className="text-gray-500 mb-2">{stat.title}</p>
            <p className="text-4xl font-bold">{stat.value.toLocaleString()}</p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-white rounded-3xl shadow-xl p-8 mb-12">
        <h2 className="text-2xl font-bold mb-6 text-center">
          الإحصائيات الشهرية للحجوزات
        </h2>
        <Bar data={chartData} />
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-3xl shadow-xl overflow-auto mb-12">
        <h2 className="text-2xl font-bold p-6 text-center">جدول الحجوزات</h2>
        <table className="min-w-full divide-y divide-gray-200 text-center">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-gray-500 uppercase tracking-wider">
                #
              </th>
              <th className="px-6 py-3 text-gray-500 uppercase tracking-wider">
                العميل
              </th>
              <th className="px-6 py-3 text-gray-500 uppercase tracking-wider">
                العقار
              </th>
              <th className="px-6 py-3 text-gray-500 uppercase tracking-wider">
                التاريخ
              </th>
              <th className="px-6 py-3 text-gray-500 uppercase tracking-wider">
                الحالة
              </th>
              <th className="px-6 py-3 text-gray-500 uppercase tracking-wider">
                السعر
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {bookingsData.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{item.id}</td>
                <td className="px-6 py-4">{item.name}</td>
                <td className="px-6 py-4">{item.property}</td>
                <td className="px-6 py-4">{item.date}</td>
                <td
                  className={`px-6 py-4 font-semibold ${
                    item.status === "مؤكد"
                      ? "text-green-600"
                      : item.status === "معلق"
                      ? "text-yellow-500"
                      : "text-red-600"
                  }`}
                >
                  {item.status}
                </td>
                <td className="px-6 py-4">
                  {item.price.toLocaleString()} جنيه
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Properties Table */}
      <div className="bg-white rounded-3xl shadow-xl overflow-auto mb-12">
        <h2 className="text-2xl font-bold p-6 text-center">جدول العقارات</h2>
        <table className="min-w-full divide-y divide-gray-200 text-center">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-gray-500 uppercase tracking-wider">
                #
              </th>
              <th className="px-6 py-3 text-gray-500 uppercase tracking-wider">
                اسم العقار
              </th>
              <th className="px-6 py-3 text-gray-500 uppercase tracking-wider">
                النوع
              </th>
              <th className="px-6 py-3 text-gray-500 uppercase tracking-wider">
                الموقع
              </th>
              <th className="px-6 py-3 text-gray-500 uppercase tracking-wider">
                السعر
              </th>
              <th className="px-6 py-3 text-gray-500 uppercase tracking-wider">
                الحالة
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {propertiesData.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{item.id}</td>
                <td className="px-6 py-4">{item.name}</td>
                <td className="px-6 py-4">{item.type}</td>
                <td className="px-6 py-4">{item.location}</td>
                <td className="px-6 py-4">
                  {item.price.toLocaleString()} جنيه
                </td>
                <td
                  className={`px-6 py-4 font-semibold ${
                    item.status === "متاحة"
                      ? "text-green-600"
                      : "text-yellow-500"
                  }`}
                >
                  {item.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Social Links */}
      <div className="flex justify-center gap-6 mb-8 text-3xl text-gray-600">
        {socialLinks.map((s, i) => (
          <a
            key={i}
            href={s.href}
            title={s.name}
            className="hover:text-orange-500 transition"
          >
            {s.icon}
          </a>
        ))}
      </div>

      <div className="text-center text-gray-500 text-sm sm:text-base">
        © 2026 جميع الحقوق محفوظة - اسم الموقع
      </div>
    </div>
  );
}
