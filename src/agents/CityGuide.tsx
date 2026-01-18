// src/pages/CityGuide.tsx
import React from "react";

// استيراد الصور بأسماء مختلفة
import cafe1 from "../assets/imgs/photo-1497366216548-37526070297c.jpg";
import cafe2 from "../assets/imgs/photo-1501183638710-841dd1904471.jpg";
import cafe3 from "../assets/imgs/photo-1507089947368-19c1da9775ae.jpg";
import restaurant1 from "../assets/imgs/photo-1522708323590-d24dbb6b0267.jpg";
import restaurant2 from "../assets/imgs/photo-1560185127-6ed189bf02f4.jpg";
import entertainment1 from "../assets/imgs/photo-1560448204-e02f11c3d0e2.jpg";
import entertainment2 from "../assets/imgs/photo-1600585154340-be6161a56a0c.jpg";
import shopping1 from "../assets/imgs/photo-1600607687939-ce8a6c25118c.jpg";
import workspaces1 from "../assets/imgs/photo-1605276374104-dee2a0ed3cd6.jpg";
import luxury1 from "../assets/imgs/photo-1600585154340-be6161a56a0c.jpg";
import { Link } from "react-router-dom";

// الأقسام بالعربي
const categories = [
  { name: "كافيهات", id: "cafes" },
  { name: "مطاعم", id: "restaurants" },
  { name: "أماكن ترفيه", id: "entertainment" },
  { name: "تسوق", id: "shopping" },
  { name: "أماكن عمل", id: "workspaces" },
  { name: "مراكز طبية", id: "medical" },
  { name: "أماكن فاخرة", id: "luxury" },
];

// بيانات الأماكن مع الصور المستوردة
const placesData = [
  {
    name: "كافيه الليل",
    category: "cafes",
    img: cafe3,
    desc: "أجواء هادئة ومريحة.",
  },

  {
    name: "مطعم النخبة",
    category: "restaurants",
    img: restaurant1,
    desc: "أشهى الأطباق مع أجواء راقية.",
  },
  {
    name: "مطعم النكهة الجديدة",
    category: "restaurants",
    img: restaurant2,
    desc: "تجربة طعام لا تُنسى.",
  },

  {
    name: "سينما ستار",
    category: "entertainment",
    img: entertainment1,
    desc: "أفضل الأفلام مع تجربة فاخرة.",
  },
  {
    name: "حديقة المرح",
    category: "entertainment",
    img: entertainment2,
    desc: "أنشطة ممتعة لجميع الأعمار.",
  },

  {
    name: "كافيه الفجر",
    category: "cafes",
    img: cafe1,
    desc: "كافيه حديث يقدم أفضل المشروبات.",
  },
  {
    name: "كافيه الحداثة",
    category: "cafes",
    img: cafe2,
    desc: "تصميم عصري ومشروبات مبتكرة.",
  },
  {
    name: "كافيه الليل",
    category: "cafes",
    img: cafe3,
    desc: "أجواء هادئة ومريحة.",
  },

  {
    name: "مطعم النخبة",
    category: "restaurants",
    img: restaurant1,
    desc: "أشهى الأطباق مع أجواء راقية.",
  },
  {
    name: "مطعم النكهة الجديدة",
    category: "restaurants",
    img: restaurant2,
    desc: "تجربة طعام لا تُنسى.",
  },

  {
    name: "سينما ستار",
    category: "entertainment",
    img: entertainment1,
    desc: "أفضل الأفلام مع تجربة فاخرة.",
  },
  {
    name: "حديقة المرح",
    category: "entertainment",
    img: entertainment2,
    desc: "أنشطة ممتعة لجميع الأعمار.",
  },

  {
    name: "مول المدينة",
    category: "shopping",
    img: shopping1,
    desc: "كل احتياجاتك في مكان واحد.",
  },

  {
    name: "مركز الابتكار",
    category: "workspaces",
    img: workspaces1,
    desc: "مساحات عمل حديثة ومجهزة بالكامل.",
  },

  {
    name: "منتجع الرويال",
    category: "luxury",
    img: luxury1,
    desc: "تجربة رفاهية لا مثيل لها.",
  },
  {
    name: "كافيه الليل",
    category: "cafes",
    img: cafe3,
    desc: "أجواء هادئة ومريحة.",
  },

  {
    name: "مطعم النخبة",
    category: "restaurants",
    img: restaurant1,
    desc: "أشهى الأطباق مع أجواء راقية.",
  },
  {
    name: "مطعم النكهة الجديدة",
    category: "restaurants",
    img: restaurant2,
    desc: "تجربة طعام لا تُنسى.",
  },

  {
    name: "سينما ستار",
    category: "entertainment",
    img: entertainment1,
    desc: "أفضل الأفلام مع تجربة فاخرة.",
  },
  {
    name: "حديقة المرح",
    category: "entertainment",
    img: entertainment2,
    desc: "أنشطة ممتعة لجميع الأعمار.",
  },

  {
    name: "سينما ستار",
    category: "entertainment",
    img: entertainment1,
    desc: "أفضل الأفلام مع تجربة فاخرة.",
  },
  {
    name: "حديقة المرح",
    category: "entertainment",
    img: entertainment2,
    desc: "أنشطة ممتعة لجميع الأعمار.",
  },

  {
    name: "مول المدينة",
    category: "shopping",
    img: shopping1,
    desc: "كل احتياجاتك في مكان واحد.",
  },

  {
    name: "مركز الابتكار",
    category: "workspaces",
    img: workspaces1,
    desc: "مساحات عمل حديثة ومجهزة بالكامل.",
  },

  {
    name: "منتجع الرويال",
    category: "luxury",
    img: luxury1,
    desc: "تجربة رفاهية لا مثيل لها.",
  },
  {
    name: "كافيه الليل",
    category: "cafes",
    img: cafe3,
    desc: "أجواء هادئة ومريحة.",
  },

  {
    name: "مطعم النخبة",
    category: "restaurants",
    img: restaurant1,
    desc: "أشهى الأطباق مع أجواء راقية.",
  },
  {
    name: "مطعم النكهة الجديدة",
    category: "restaurants",
    img: restaurant2,
    desc: "تجربة طعام لا تُنسى.",
  },

  {
    name: "سينما ستار",
    category: "entertainment",
    img: entertainment1,
    desc: "أفضل الأفلام مع تجربة فاخرة.",
  },
  {
    name: "حديقة المرح",
    category: "entertainment",
    img: entertainment2,
    desc: "أنشطة ممتعة لجميع الأعمار.",
  },

  {
    name: "سينما ستار",
    category: "entertainment",
    img: entertainment1,
    desc: "أفضل الأفلام مع تجربة فاخرة.",
  },
  {
    name: "حديقة المرح",
    category: "entertainment",
    img: entertainment2,
    desc: "أنشطة ممتعة لجميع الأعمار.",
  },

  {
    name: "مول المدينة",
    category: "shopping",
    img: shopping1,
    desc: "كل احتياجاتك في مكان واحد.",
  },

  {
    name: "مركز الابتكار",
    category: "workspaces",
    img: workspaces1,
    desc: "مساحات عمل حديثة ومجهزة بالكامل.",
  },

  {
    name: "منتجع الرويال",
    category: "luxury",
    img: luxury1,
    desc: "تجربة رفاهية لا مثيل لها.",
  },
  {
    name: "كافيه الليل",
    category: "cafes",
    img: cafe3,
    desc: "أجواء هادئة ومريحة.",
  },

  {
    name: "مطعم النخبة",
    category: "restaurants",
    img: restaurant1,
    desc: "أشهى الأطباق مع أجواء راقية.",
  },
  {
    name: "مطعم النكهة الجديدة",
    category: "restaurants",
    img: restaurant2,
    desc: "تجربة طعام لا تُنسى.",
  },

  {
    name: "سينما ستار",
    category: "entertainment",
    img: entertainment1,
    desc: "أفضل الأفلام مع تجربة فاخرة.",
  },
  {
    name: "حديقة المرح",
    category: "entertainment",
    img: entertainment2,
    desc: "أنشطة ممتعة لجميع الأعمار.",
  },
  {
    name: "مطعم النكهة الجديدة",
    category: "restaurants",
    img: restaurant2,
    desc: "تجربة طعام لا تُنسى.",
  },

  {
    name: "سينما ستار",
    category: "entertainment",
    img: entertainment1,
    desc: "أفضل الأفلام مع تجربة فاخرة.",
  },
  {
    name: "حديقة المرح",
    category: "entertainment",
    img: entertainment2,
    desc: "أنشطة ممتعة لجميع الأعمار.",
  },

  {
    name: "كافيه الفجر",
    category: "cafes",
    img: cafe1,
    desc: "كافيه حديث يقدم أفضل المشروبات.",
  },
  {
    name: "كافيه الحداثة",
    category: "cafes",
    img: cafe2,
    desc: "تصميم عصري ومشروبات مبتكرة.",
  },
  {
    name: "كافيه الليل",
    category: "cafes",
    img: cafe3,
    desc: "أجواء هادئة ومريحة.",
  },

  {
    name: "مطعم النخبة",
    category: "restaurants",
    img: restaurant1,
    desc: "أشهى الأطباق مع أجواء راقية.",
  },
  {
    name: "مطعم النكهة الجديدة",
    category: "restaurants",
    img: restaurant2,
    desc: "تجربة طعام لا تُنسى.",
  },

  {
    name: "سينما ستار",
    category: "entertainment",
    img: entertainment1,
    desc: "أفضل الأفلام مع تجربة فاخرة.",
  },
  {
    name: "حديقة المرح",
    category: "entertainment",
    img: entertainment2,
    desc: "أنشطة ممتعة لجميع الأعمار.",
  },

  {
    name: "مول المدينة",
    category: "shopping",
    img: shopping1,
    desc: "كل احتياجاتك في مكان واحد.",
  },

  {
    name: "مركز الابتكار",
    category: "workspaces",
    img: workspaces1,
    desc: "مساحات عمل حديثة ومجهزة بالكامل.",
  },

  {
    name: "منتجع الرويال",
    category: "luxury",
    img: luxury1,
    desc: "تجربة رفاهية لا مثيل لها.",
  },
  {
    name: "كافيه الليل",
    category: "cafes",
    img: cafe3,
    desc: "أجواء هادئة ومريحة.",
  },

  {
    name: "مطعم النخبة",
    category: "restaurants",
    img: restaurant1,
    desc: "أشهى الأطباق مع أجواء راقية.",
  },
  {
    name: "مطعم النكهة الجديدة",
    category: "restaurants",
    img: restaurant2,
    desc: "تجربة طعام لا تُنسى.",
  },

  {
    name: "سينما ستار",
    category: "entertainment",
    img: entertainment1,
    desc: "أفضل الأفلام مع تجربة فاخرة.",
  },
  {
    name: "حديقة المرح",
    category: "entertainment",
    img: entertainment2,
    desc: "أنشطة ممتعة لجميع الأعمار.",
  },

  {
    name: "سينما ستار",
    category: "entertainment",
    img: entertainment1,
    desc: "أفضل الأفلام مع تجربة فاخرة.",
  },
  {
    name: "حديقة المرح",
    category: "entertainment",
    img: entertainment2,
    desc: "أنشطة ممتعة لجميع الأعمار.",
  },

  {
    name: "مول المدينة",
    category: "shopping",
    img: shopping1,
    desc: "كل احتياجاتك في مكان واحد.",
  },

  {
    name: "مركز الابتكار",
    category: "workspaces",
    img: workspaces1,
    desc: "مساحات عمل حديثة ومجهزة بالكامل.",
  },
];

const CityGuide = () => {
  return (
    <div className="space-y-32 p-8">
      {/* Hero */}
      <section className="h-[500px] bg-gradient-to-r from-purple-500 to-pink-500 flex flex-col items-center justify-center text-white rounded-lg shadow-lg">
        <h1 className="text-6xl font-bold text-center mb-4">
          اكتشف أرقى وأحدث الأماكن في مدينتك
        </h1>
        <p className="text-xl text-center max-w-3xl">
          دليل شامل لجميع الأماكن الحديثة والراقية في المدينة: كافيهات، مطاعم،
          ترفيه، تسوق، أماكن عمل، مراكز طبية، وأكثر.
        </p>
      </section>

      {/* Categories Navigation */}
      <section className="text-center sticky top-0 bg-white z-10 p-4 shadow">
        <h2 className="text-3xl mb-4">تصفح حسب الفئة</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="border border-purple-600 text-purple-700 font-semibold px-6 py-2 rounded-full hover:bg-purple-100 transition"
            >
              {cat.name}
            </a>
          ))}
        </div>
      </section>

      {/* Sections */}
      {categories.map((cat) => (
        <section key={cat.id} id={cat.id}>
          <h2 className="text-4xl mb-8 text-center">{cat.name}</h2>
          <div className="grid grid-cols-3 gap-8">
            {placesData
              .filter((p) => p.category === cat.id)
              .map((place, i) => (
                <div
                  key={i}
                  className="border p-6 rounded-lg shadow-lg hover:shadow-2xl transition"
                >
                  <img
                    src={place.img}
                    alt={place.name}
                    className="w-full h-56 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-2xl font-bold mb-2">{place.name}</h3>
                  <p className="text-gray-700">{place.desc}</p>
                </div>
              ))}
          </div>
        </section>
      ))}

      {/* Call To Action */}
      <section className="bg-purple-700 text-white p-20 text-center rounded-lg shadow-2xl">
        <h2 className="text-5xl mb-6 font-bold">خطط زيارتك الآن</h2>
        <p className="mb-8 text-xl max-w-3xl mx-auto">
          احصل على تجربة فريدة في أرقى وأحدث الأماكن بالمدينة، سواء كنت تبحث عن
          ترفيه، تسوق، أو رفاهية.
        </p>
        <Link to="/bookings">
          <button className="bg-white text-purple-700 px-10 py-5 rounded-full font-bold hover:bg-gray-100 transition">
            احجز زيارة
          </button>
        </Link>
      </section>
    </div>
  );
};

export default CityGuide;
