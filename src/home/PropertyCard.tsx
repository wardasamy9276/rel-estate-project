type Property = {
  id: number;
  title: string;
  price: string;
  location: string;
  type: string;
  rating: number; // من 1 لـ 5
  features: string[];
  image: string;
};

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <div
      className="bg-white rounded-xl shadow-md overflow-hidden
     hover:shadow-xl transition"
    >
      <img
        src={property.image}
        alt={property.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4 flex flex-col gap-2">
        <h3 className="font-bold text-lg">{property.title}</h3>
        <p className="text-sm text-gray-500">{property.location}</p>

        {/* النجوم */}
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4].map((i) => (
            <span key={i}>{i <= property.rating ? "⭐" : "☆"}</span>
          ))}
        </div>

        <p className="text-orange-600 font-bold">{property.price}</p>
        <p className="text-sm bg-gray-100 w-fit px-2 py-1 rounded">
          {property.type}
        </p>

        {/* المميزات */}
        <div className="flex flex-wrap gap-2 mt-2">
          {property.features.slice(0, 6).map((f, i) => (
            <span
              key={i}
              className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full"
            >
              {f}
            </span>
          ))}
          {property.features.length > 6 && (
            <span className="text-xs text-gray-500">
              +{property.features.length - 6} المزيد
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
