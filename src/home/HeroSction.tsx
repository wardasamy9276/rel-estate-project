import { useState } from "react";
// import ImgHero from "../assets/imgg.jpg";

function HeroSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() !== "") {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const datahero = [
    {
      title: "كن على اطلاع دائم",
      description:
        "احصل على أحدث العقارات وتحليلات السوق والعروض الحصرية عبر بريدك الإلكتروني",
    },
  ];

  return (
    <div className="w-full h-screen relative">
      {datahero.map((item, index) => (
        <div
          key={index}
          className="w-full h-full bg-cover bg-center 
          flex items-center justify-center bg-amber-950"
        >
          {/* Container النصوص */}
          <div className="text-center max-w-md sm:max-w-2xl p-4 sm:p-6">
            <h1
              className="text-3xl sm:text-5xl md:text-7xl
             font-extrabold text-white mb-4 sm:mb-6 
             leading-snug sm:leading-tight"
            >
              {item.title}
            </h1>
            <p
              className="text-md sm:text-xl md:text-2xl
             text-red-300 mb-4 sm:mb-8"
            >
              {item.description}
            </p>

            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
            >
              <input
                type="email"
                placeholder="ادخل البريد الالكتروني"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full sm:w-auto 
                flex-1 px-4 sm:px-6 py-2 sm:py-3 rounded-full border
                 border-orange-700 
                bg-orange-900 focus:outline-none focus:ring-2
                 focus:ring-orange-700 text-center
                 text-sm sm:text-lg
                  placeholder-white hover:bg-orange-600 transition
                  "
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-4 sm:px-8 py-2 sm:py-3 bg-orange-900 text-white text-sm sm:text-lg
                 rounded-full hover:bg-orange-600 transition"
              >
                اشترك الآن
              </button>
            </form>

            {subscribed && (
              <p className="mt-3 text-sm sm:text-lg text-white font-semibold">
                تم الاشتراك ✅
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default HeroSection;
