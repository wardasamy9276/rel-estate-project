import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { Link } from "react-router-dom"; // لو React Router
// import Link from "next/link"; // لو Next.js

const aboutSections = [
  {
    title: "من نحن",
    text: "نحن شركة متخصصة في تقديم أفضل الحلول العقارية، نساعدك في اختيار وحدتك المثالية سواء للسكن أو الاستثمار مع متابعة كاملة حتى الاستلام.",
  },
  {
    title: "رؤيتنا",
    text: "نسعى لأن نكون الاختيار الأول في السوق العقاري من خلال تقديم تجربة شراء سهلة وآمنة وشفافة لعملائنا.",
  },
  {
    title: "لماذا نحن؟",
    text: "خبرة – مصداقية – دعم كامل – متابعة بعد البيع – حلول سداد مرنة تناسب كل الاحتياجات.",
  },
];

const footerLinks = [
  {
    title: "روابط سريعة",
    links: [
      { name: "الرئيسية", href: "/" },
      { name: "المشروعات", href: "/projects" },
      { name: "عن الشركة", href: "/about" },
      { name: "خدماتنا", href: "/services" },
      { name: "من نحن", href: "/who" },
      { name: "تواصل معنا", href: "/contact" },
    ],
  },
  {
    title: "خدماتنا",
    links: [
      { name: "الاستلام", href: "/delivery" },
      { name: "أنظمة السداد", href: "/payment-systems" },
      { name: "الاستثمار العقاري", href: "/investment" },
      { name: "انظمه الكاش", href: "/cash" },
      { name: "انظمه التقسيط", href: "/installments" },
      { name: "الدعم الفني", href: "/support" },
    ],
  },
  {
    title: "مناطقنا",
    links: [
      { name: "القاهرة الجديدة", href: "/new-cairo" },
      { name: "العاصمة الإدارية", href: "/capital" },
      { name: "الشيخ زايد", href: "/sheikh-zayed" },
      { name: "الساحل الشمالي", href: "/north-coast" },
      { name: "اكتوبر الجديده", href: "/new-october" },
      { name: "زهراء المعادي", href: "/maadi" },
      { name: "مدينه نصر", href: "/nasr-city" },
      { name: "الرحاب", href: "/rehab" },
      { name: "مدينه بدر", href: "/badr-city" },
    ],
  },
];

const socialLinks = [
  { icon: <FaFacebookF />, name: "Facebook", href: "#" },
  { icon: <FaTwitter />, name: "Twitter", href: "#" },
  { icon: <FaInstagram />, name: "Instagram", href: "#" },
  { icon: <FaLinkedinIn />, name: "LinkedIn", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 text-center">
        {/* العنوان */}
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-2">اسم الموقع</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            منصة متكاملة لتسويق وبيع الوحدات العقارية بأفضل أنظمة السداد وخدمة
            عملاء احترافية حتى بعد التسليم.
          </p>
        </div>

        {/* من نحن / رؤيتنا / لماذا نحن */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12 text-center">
          {aboutSections.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <h3 className="text-xl sm:text-2xl font-bold mb-2">
                {item.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        {/* الروابط والسوشيال */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-8 mb-12 text-center">
          {footerLinks.map((section, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <h3 className="font-bold text-lg sm:text-xl mb-2">
                {section.title}
              </h3>
              <ul className="space-y-1 sm:space-y-2">
                {section.links.map((link, i) => (
                  <li
                    key={i}
                    className="hover:text-white transition text-sm sm:text-base"
                  >
                    <Link to={link.href}>{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* السوشيال */}
          <div className="flex flex-col items-center gap-2 mt-4 sm:mt-0">
            <h3 className="font-bold text-lg sm:text-xl mb-2">تابعنا</h3>
            <div className="flex flex-col gap-2 text-2xl text-gray-400">
              {socialLinks.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  className="hover:text-white transition"
                  title={item.name}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* النشرة البريدية */}
        <div className="bg-gray-800 rounded-3xl p-6 sm:p-10 flex flex-col sm:flex-row justify-center items-center gap-4 mb-12">
          <h3 className="text-lg sm:text-2xl font-bold text-center">
            اشترك ليصلك كل جديد عن أحدث العروض
          </h3>
          <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-2 sm:gap-0">
            <input
              type="email"
              placeholder="اكتب بريدك الإلكتروني"
              className="p-4 rounded-lg sm:rounded-r-none w-full sm:w-80 text-amber-600 outline-none"
            />
            <button className="bg-orange-500 px-8 py-4 rounded-lg sm:rounded-l-none hover:bg-orange-600 transition text-white font-semibold">
              اشتراك
            </button>
          </div>
        </div>

        {/* الحقوق */}
        <div className="text-center text-gray-500 border-t border-gray-700 pt-6 text-sm sm:text-base">
          © 2026 جميع الحقوق محفوظة - اسم الموقع
        </div>
      </div>
    </footer>
  );
}
