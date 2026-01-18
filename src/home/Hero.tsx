import { useState } from "react";
import { Link } from "react-router-dom";

export default function PropertyFilter() {
  const [forSale, setForSale] = useState("للبيع");
  const [propertyType, setPropertyType] = useState("");
  const [status, setStatus] = useState("");
  const [province, setProvince] = useState("");
  const [compound, setCompound] = useState("");
  const [features, setFeatures] = useState<string[]>([]);

  const [provinceOpen, setProvinceOpen] = useState(false);
  const [propertyTypeOpen, setPropertyTypeOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);

  const provinces = [
    "الشروق",
    "الرحاب",
    "الشيخ زايد",
    "التجمع الخامس",

    "مدينة بدر",
    "العبور",
    "أكتوبر الجديدة",
    "التجمع الأول",
    "القاهرة",
    "الجيزة",
    "الإسكندرية",
  ];

  const propertyTypes = ["مباني", "شقق", "فلل", "أراضي", "مكاتب"];
  const statuses = ["جاهز", "تحت الإنشاء", "أملاك", "مستعمل"];
  const allFeatures = [
    "مسبح",
    "جيم",
    "حديقة",
    "موقف سيارات",
    "أمن",
    "مصعد",
    "ملعب للأطفال",
    "نادي اجتماعي",
    "منطقة تسوق",
  ];

  const toggleFeature = (feature: string) => {
    if (features.includes(feature)) {
      setFeatures(features.filter((f) => f !== feature));
    } else {
      setFeatures([...features, feature]);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault(); // يمنع الريلود
    const data = {
      forSale,
      propertyType,
      status,
      province,
      compound,
      features,
    };

    // هنا بدل alert، ابعته للـ API أو استعمله في أي مكان
    console.log("تم إرسال البيانات:", data);

    // مثال: إرسال للـ API
    // fetch("/api/search", { method: "POST", body: JSON.stringify(data) });
  };

  return (
    <div className=" p-9">
      <p className="text-2xl font-bold text-[#ffff] mb-6 text-center font-bold  p-4">
        ابحث عن عقارك المفضل بسهولة
      </p>
      <div className="w-full flex justify-center items-center mt-12 px-4">
        <form
          onSubmit={handleSearch}
          className="bg-gray-100 p-6 rounded-lg w-full max-w-6xl flex flex-col gap-6 items-center shadow-lg"
        >
          {/* أول صف: Inputs الأساسية */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full justify-center">
            {/* للبيع / للإيجار */}
            <select
              value={forSale}
              onChange={(e) => setForSale(e.target.value)}
              className="p-3 rounded border border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-400 w-full sm:w-48 text-center"
            >
              <option>للبيع</option>
              <option>للإيجار</option>
            </select>

            {/* نوع العقار */}
            <div className="relative w-full sm:w-48">
              <button
                type="button"
                onClick={() => setPropertyTypeOpen(!propertyTypeOpen)}
                className="w-full p-3 rounded border border-orange-500 text-center bg-white flex justify-between items-center"
              >
                {propertyType || "نوع العقار"}
                <span>{propertyTypeOpen ? "▲" : "▼"}</span>
              </button>
              {propertyTypeOpen && (
                <div className="absolute top-full left-0 mt-1 z-50 w-full bg-white border border-orange-500 rounded max-h-48 overflow-y-auto shadow-lg">
                  {propertyTypes.map((type) => (
                    <div
                      key={type}
                      onClick={() => {
                        setPropertyType(type);
                        setPropertyTypeOpen(false);
                      }}
                      className="px-4 py-2 cursor-pointer hover:bg-orange-100 text-center"
                    >
                      {type}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* الحالة */}
            <div className="relative w-full sm:w-48">
              <button
                type="button"
                onClick={() => setStatusOpen(!statusOpen)}
                className="w-full p-3 rounded border border-orange-500 text-center bg-white flex justify-between items-center"
              >
                {status || "حالة العقار"}
                <span>{statusOpen ? "▲" : "▼"}</span>
              </button>
              {statusOpen && (
                <div className="absolute top-full left-0 mt-1 z-50 w-full bg-white border border-orange-500 rounded max-h-48 overflow-y-auto shadow-lg">
                  {statuses.map((s) => (
                    <div
                      key={s}
                      onClick={() => {
                        setStatus(s);
                        setStatusOpen(false);
                      }}
                      className="px-4 py-2 cursor-pointer hover:bg-orange-100 text-center"
                    >
                      {s}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* المحافظة */}
            <div className="relative w-full sm:w-48">
              <button
                type="button"
                onClick={() => setProvinceOpen(!provinceOpen)}
                className="w-full p-3 rounded border border-orange-500 text-center bg-white flex justify-between items-center"
              >
                {province || "المحافظة"}
                <span>{provinceOpen ? "▲" : "▼"}</span>
              </button>
              {provinceOpen && (
                <div className="absolute top-full left-0 mt-1 z-50 w-full bg-white border border-orange-500 rounded max-h-48 overflow-y-auto shadow-lg">
                  {provinces.map((p) => (
                    <div
                      key={p}
                      onClick={() => {
                        setProvince(p);
                        setProvinceOpen(false);
                      }}
                      className="px-4 py-2 cursor-pointer hover:bg-orange-100 text-center"
                    >
                      {p}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* الكمبوند */}
            <input
              type="text"
              placeholder="اسم الكمبوند"
              value={compound}
              onChange={(e) => setCompound(e.target.value)}
              className="p-3 rounded border border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-400 w-full sm:w-48 text-center"
            />
          </div>

          {/* Features Dropdown */}
          <div className="w-full relative">
            <button
              type="button"
              onClick={() => setFeaturesOpen(!featuresOpen)}
              className="w-full sm:w-96 p-3 rounded border border-orange-500 text-center bg-white flex justify-between items-center"
            >
              {features.length > 0
                ? `المميزات المختارة (${features.length})`
                : "اختر المميزات"}
              <span className="ml-2">{featuresOpen ? "▲" : "▼"}</span>
            </button>

            {featuresOpen && (
              <div className="absolute top-full left-0 mt-1 z-50 w-full sm:w-96 bg-white border border-orange-500 rounded max-h-48 overflow-y-auto shadow-lg">
                {allFeatures.map((feature) => (
                  <label
                    key={feature}
                    className="flex items-center px-4 py-2 cursor-pointer hover:bg-orange-100"
                  >
                    <input
                      type="checkbox"
                      checked={features.includes(feature)}
                      onChange={() => toggleFeature(feature)}
                      className="ml-2"
                    />
                    {feature}
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Tags للميزات المختارة */}
          {features.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {features.map((f) => (
                <span
                  key={f}
                  className="px-3 py-1 bg-orange-200 text-orange-700 rounded-full text-sm"
                >
                  {f}
                </span>
              ))}
            </div>
          )}

          {/* زر البحث */}
          <Link to={"/resultsPage"}>
            <button
              type="submit"
              className="px-8 py-3 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition mt-4"
            >
              بحث
            </button>
          </Link>
        </form>
      </div>
    </div>
  );
}
