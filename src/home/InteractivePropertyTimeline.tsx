import officeImg from "../assets/imgs/photo-1497366216548-37526070297c.jpg";
import landImg from "../assets/imgs/photo-1501183638710-841dd1904471.jpg";
import seaVillaImg from "../assets/imgs/photo-1507089947368-19c1da9775ae.jpg";
import apartmentImg from "../assets/imgs/photo-1522708323590-d24dbb6b0267.jpg";
import luxuryApartmentImg from "../assets/imgs/photo-1560185127-6ed189bf02f4.jpg";
import furnishedApartmentImg from "../assets/imgs/photo-1560448204-e02f11c3d0e2.jpg";
import luxuryVillaImg from "../assets/imgs/photo-1600585154340-be6161a56a0c.jpg";
import duplexImg from "../assets/imgs/photo-1600607687939-ce8a6c25118c.jpg";
import heroImg from "../assets/imgs/imgHero.jpg";

const properties = [
  {
    id: 1,
    title: "فيلا فاخرة",
    image: officeImg,
    price: "5,000,000 جنيه",
    features: ["مسبح", "جراج"],
  },
  {
    id: 2,
    title: "شقة مودرن",
    image: landImg,
    price: "1,200,000 جنيه",
    features: ["أمن", "مصعد"],
  },
  {
    id: 3,
    title: "دوبلكس",
    image: seaVillaImg,
    price: "4,200,000 جنيه",
    features: ["حديقة", "تراس"],
  },
  {
    id: 4,
    title: "دوبلكس",
    image: apartmentImg,
    price: "4,200,000 جنيه",
    features: ["حديقة", "تراس"],
  },
  {
    id: 5,
    title: "دوبلكس",
    image: luxuryApartmentImg,
    price: "4,200,000 جنيه",
    features: ["حديقة", "تراس"],
  },
  {
    id: 6,
    title: "دوبلكس",
    image: furnishedApartmentImg,
    price: "4,200,000 جنيه",
    features: ["حديقة", "تراس"],
  },
  {
    id: 7,
    title: "دوبلكس",
    image: luxuryVillaImg,
    price: "4,200,000 جنيه",
    features: ["حديقة", "تراس"],
  },
  {
    id: 8,
    title: "دوبلكس",
    image: duplexImg,
    price: "4,200,000 جنيه",
    features: ["حديقة", "تراس"],
  },
];

export default function InteractiveTiles() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-wrap gap-4 justify-center">
      {properties.map((p) => (
        <div
          key={p.id}
          className="relative w-64 h-64 overflow-hidden rounded-xl cursor-pointer transform transition-all duration-300 hover:scale-105"
        >
          <img
            src={p.image}
            alt={p.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition flex flex-col justify-end p-4 text-white">
            <h3 className="text-lg font-bold">{p.title}</h3>
            <p className="font-semibold">{p.price}</p>
            <div className="flex gap-2 mt-2 text-sm">
              {p.features.map((f, i) => (
                <span
                  key={i}
                  className="bg-orange-500 px-2 py-1 rounded text-white font-medium"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
