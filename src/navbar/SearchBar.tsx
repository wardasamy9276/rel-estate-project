import { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom"; // لو تستخدم React Router

export default function SearchBar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate(); // للتوجيه للصفحة الجديدة

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault(); // يمنع page reload
    if (search.trim() !== "") {
      // Redirect لصفحة النتائج مع قيمة البحث
      navigate(`/search?query=${encodeURIComponent(search)}`);
      navigate(`/search?القاهره الجديده=${encodeURIComponent(search)}`);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex-1 min-w-[150px] max-w-md w-full relative mx-2 "
    >
      <input
        type="text"
        placeholder="اين تريد تسكن"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 pl-4 pr-10 rounded-full border 
        border-gray-300 focus:outline-none focus:ring-2 
        focus:ring-[#1ec1fcaa] text-center"
      />
      {/* Search Icon */}
      <button
        type="submit"
        className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500"
      >
        <IoSearchOutline className="w-5 h-5" />
      </button>
    </form>
  );
}
