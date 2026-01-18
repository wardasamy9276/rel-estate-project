import PropertyCard from "./PropertyCard";
import officeImg from "../assets/imgs/photo-1497366216548-37526070297c.jpg"; // مكتب
import landImg from "../assets/imgs/photo-1501183638710-841dd1904471.jpg"; // أرض
import seaVillaImg from "../assets/imgs/photo-1507089947368-19c1da9775ae.jpg"; // فيلا بحر
import apartmentImg from "../assets/imgs/photo-1522708323590-d24dbb6b0267.jpg"; // شقة
import luxuryApartmentImg from "../assets/imgs/photo-1560185127-6ed189bf02f4.jpg"; // شقة لوكس
import furnishedApartmentImg from "../assets/imgs/photo-1560448204-e02f11c3d0e2.jpg"; // شقة مفروشة
import luxuryVillaImg from "../assets/imgs/photo-1600585154340-be6161a56a0c.jpg"; // فيلا فاخرة
import duplexImg from "../assets/imgs/photo-1600607687939-ce8a6c25118c.jpg"; // دوبلكس
import heroImg from "../assets/imgs/imgHero.jpg"; // صورة الهيرو

const properties = [
  {
    id: 1,
    title: "فيلا فاخرة",
    price: "5,000,000 جنيه",
    location: "القاهرة الجديدة",
    type: "فيلا",
    rating: 5,
    image: officeImg,
    features: ["مسبح", "جيم", "حديقة", "جراج", "أمن", "مصعد", "نادي", "تراس"],
  },
  {
    id: 2,
    title: "شقة مودرن",
    price: "1,200,000 جنيه",
    location: "مدينة نصر",
    type: "شقة",
    rating: 4,
    image: landImg,
    features: ["أمن", "مصعد", "جراج", "قريب من المترو", "واي فاي", "تراس"],
  },
  {
    id: 3,
    title: "شقة مفروشة",
    price: "950,000 جنيه",
    location: "المعادي",
    type: "شقة",
    rating: 3,
    image: seaVillaImg,
    features: ["تكييف", "واي فاي", "مصعد", "أمن", "قريبة من الخدمات"],
  },
  {
    id: 4,
    title: "فيلا بحديقة",
    price: "7,500,000 جنيه",
    location: "الشيخ زايد",
    type: "فيلا",
    rating: 5,
    image: apartmentImg,
    features: ["حديقة", "مسبح", "جراج", "أمن", "غرفة مربية", "نادي"],
  },
  {
    id: 5,
    title: "مكتب إداري",
    price: "2,000,000 جنيه",
    location: "التجمع الخامس",
    type: "مكتب",
    rating: 4,
    image: luxuryApartmentImg,
    features: ["إنترنت", "أمن", "جراج", "مصعد", "تكييف مركزي"],
  },
  {
    id: 6,
    title: "شقة اقتصادية",
    price: "700,000 جنيه",
    location: "حلوان",
    type: "شقة",
    rating: 3,
    image: furnishedApartmentImg,
    features: ["قريبة من المواصلات", "مصعد", "غاز", "عداد كهربا"],
  },
  {
    id: 7,
    title: "فيلا بحر",
    price: "9,000,000 جنيه",
    location: "الساحل الشمالي",
    type: "فيلا",
    rating: 5,
    image: luxuryVillaImg,
    features: ["إطلالة بحر", "مسبح", "حديقة", "أمن", "تراس", "جراج"],
  },
  {
    id: 8,
    title: "شقة لوكس",
    price: "2,500,000 جنيه",
    location: "المهندسين",
    type: "شقة",
    rating: 4,
    image: duplexImg,
    features: ["تشطيب فاخر", "مصعد", "أمن", "تكييف", "جراج"],
  },
  {
    id: 9,
    title: "دوبلكس",
    price: "4,200,000 جنيه",
    location: "الرحاب",
    type: "دوبلكس",
    rating: 5,
    image: heroImg,
    features: ["حديقة", "جراج", "أمن", "غرفة ملابس", "تراس"],
  },
  {
    id: 10,
    title: "أرض مباني",
    price: "3,000,000 جنيه",
    location: "6 أكتوبر",
    type: "أرض",
    rating: 4,
    image: seaVillaImg,
    features: ["قريبة من الطريق", "مرخصة", "مرافق", "مساحة كبيرة"],
  },
  {
    id: 11,
    title: "أرض مباني",
    price: "3,000,000 جنيه",
    location: "6 أكتوبر",
    type: "أرض",
    rating: 4,
    image: luxuryVillaImg,
    features: ["قريبة من الطريق", "مرخصة", "مرافق", "مساحة كبيرة"],
  },
  {
    id: 12,
    title: "أرض مباني",
    price: "3,000,000 جنيه",
    location: "6 أكتوبر",
    type: "أرض",
    rating: 4,
    image: seaVillaImg,
    features: ["قريبة من الطريق", "مرخصة", "مرافق", "مساحة كبيرة"],
  },
];

export default function PropertiesGrid() {
  return (
    <div className="w-full p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {properties.map((p) => (
          <PropertyCard key={p.id} property={p} />
        ))}
      </div>
    </div>
  );
}
