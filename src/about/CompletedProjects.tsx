import { motion } from "framer-motion";
import Counter from "./Counter";
import imgee from "../assets/imgHero.jpg";

const projects = [
  {
    title: "كمبوند سكني - القاهرة الجديدة",
    location: "القاهرة الجديدة",
    year: "2023",
    image: imgee,
  },
  {
    title: "مول تجاري - العاصمة الإدارية",
    location: "العاصمة الإدارية",
    year: "2022",
    image: imgee,
  },
  {
    title: "برج إداري - الشيخ زايد",
    location: "الشيخ زايد",
    year: "2021",
    image: imgee,
  },
  {
    title: "كمبوند فاخر - الساحل الشمالي",
    location: "الساحل الشمالي",
    year: "2024",
    image: imgee,
  },
];

export default function CompletedProjects() {
  return (
    <div className="w-full">
      {/* HERO */}
      <section className="h-[80vh] bg-gray-900 text-white flex items-center justify-center text-center">
        <div>
          <h1 className="text-6xl font-bold mb-6">مشروعاتنا المنفذة</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            نفخر بسجل حافل من المشروعات التي تم تنفيذها بأعلى معايير الجودة في
            مختلف أنحاء الجمهورية.
          </p>
        </div>
      </section>

      {/* نبذة */}
      <section className="max-w-7xl mx-auto px-8 py-32">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-8">خبرة تمتد لسنوات</h2>
            <p className="text-gray-600 leading-loose text-xl">
              خلال السنوات الماضية قمنا بتنفيذ عشرات المشروعات السكنية والتجارية
              والإدارية، مع الالتزام الكامل بالجودة، ومواعيد التسليم، وأعلى
              معايير البناء الحديثة.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="bg-gray-100 p-10 rounded-3xl text-center">
              <h3 className="text-5xl font-bold text-orange-500">+120</h3>
              <p className="text-gray-600">مشروع تم تنفيذه</p>
            </div>
            <div className="bg-gray-100 p-10 rounded-3xl text-center">
              <h3 className="text-5xl font-bold text-orange-500">+15</h3>
              <p className="text-gray-600">سنة خبرة</p>
            </div>
            <div className="bg-gray-100 p-10 rounded-3xl text-center">
              <h3 className="text-5xl font-bold text-orange-500">+50</h3>
              <p className="text-gray-600">عميل استراتيجي</p>
            </div>
            <div className="bg-gray-100 p-10 rounded-3xl text-center">
              <h3 className="text-5xl font-bold text-orange-500">100%</h3>
              <p className="text-gray-600">التزام بالتسليم</p>
            </div>
          </div>
        </div>
      </section>

      {/* الأرقام والإنجازات (العدّ المتحرك) */}
      <section className="bg-gray-100 py-32">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h2 className="text-5xl font-bold mb-6">أرقام نفتخر بها</h2>
          <p className="text-gray-600 mb-20 text-xl">
            مسيرة مليئة بالنجاحات والإنجازات في مجال التطوير العقاري
          </p>

          <div className="grid md:grid-cols-4 gap-12">
            <div className="bg-white p-12 rounded-[40px] shadow-xl">
              <h3 className="text-6xl font-bold text-orange-500 mb-4">
                +<Counter target={120} />
              </h3>
              <p className="text-gray-600 text-lg">مشروع تم تنفيذه</p>
            </div>

            <div className="bg-white p-12 rounded-[40px] shadow-xl">
              <h3 className="text-6xl font-bold text-orange-500 mb-4">
                +<Counter target={15} />
              </h3>
              <p className="text-gray-600 text-lg">سنة خبرة</p>
            </div>

            <div className="bg-white p-12 rounded-[40px] shadow-xl">
              <h3 className="text-6xl font-bold text-orange-500 mb-4">
                +<Counter target={50} />
              </h3>
              <p className="text-gray-600 text-lg">عميل استراتيجي</p>
            </div>

            <div className="bg-white p-12 rounded-[40px] shadow-xl">
              <h3 className="text-6xl font-bold text-orange-500 mb-4">
                <Counter target={100} />%
              </h3>
              <p className="text-gray-600 text-lg">نسبة الالتزام بالتسليم</p>
            </div>
          </div>
        </div>
      </section>

      {/* المشاريع */}
      <section className="bg-white py-32">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-5xl font-bold text-center mb-20">
            أبرز مشروعاتنا
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-100 rounded-3xl overflow-hidden shadow-xl"
              >
                <div className="h-64">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-600">{project.location}</p>
                  <p className="text-sm text-gray-400 mt-2">
                    سنة التنفيذ: {project.year}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 text-white py-32 text-center">
        <h2 className="text-5xl font-bold mb-8">
          هل تبحث عن شريك موثوق لمشروعك القادم؟
        </h2>
        <p className="text-gray-300 mb-10 text-xl">
          تواصل معنا الآن ودعنا نبدأ في تنفيذ مشروعك القادم بأعلى جودة.
        </p>
        <button className="bg-orange-500 px-12 py-5 rounded-xl text-xl hover:bg-orange-600 transition">
          تواصل معنا
        </button>
      </section>
    </div>
  );
}
