import { useState } from "react";
import PropertiesCard from "../home/PropertiesCard";
import CashSystem from "./CashSystem";
export default function UnitConfigurator() {
  const [project, setProject] = useState("Mountain View");
  const [unitType, setUnitType] = useState("شقة");
  const [area, setArea] = useState(120);

  const basePrice = area * 15000;

  return (
    <div>
      <h1 className="text-center font-bold text-cyan-900 text-6xl pt-5">
        اين تريد تسكن
      </h1>
      <PropertiesCard />

      <section className="max-w-7xl mx-auto p-8 -mt-20 relative z-10">
        <div className="bg-white rounded-3xl shadow-xl p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="mb-2 text-gray-600">المشروع</p>
            <select
              value={project}
              onChange={(e) => setProject(e.target.value)}
              className="w-full p-3 border rounded-xl"
            >
              <option>Mountain View</option>
              <option>Palm Hills</option>
              <option>SODIC</option>
            </select>
          </div>

          <div>
            <p className="mb-2 text-gray-600">نوع الوحدة</p>
            <select
              value={unitType}
              onChange={(e) => setUnitType(e.target.value)}
              className="w-full p-3 border rounded-xl"
            >
              <option>شقة</option>
              <option>فيلا</option>
              <option>تاون هاوس</option>
            </select>
          </div>

          <div>
            <p className="mb-2 text-gray-600">المساحة (م²)</p>
            <input
              type="range"
              min={80}
              max={400}
              value={area}
              onChange={(e) => setArea(+e.target.value)}
              className="w-full"
            />
            <p className="text-xl font-bold mt-2">{area} م²</p>
          </div>

          <div className="md:col-span-3 bg-gray-100 p-6 rounded-xl mt-4">
            <p className="text-gray-600">السعر التقريبي</p>
            <p className="text-4xl font-bold">
              {basePrice.toLocaleString()} جنيه
            </p>
          </div>
        </div>
      </section>
      <CashSystem />
    </div>
  );
}
