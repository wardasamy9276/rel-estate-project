import { Link } from "react-router-dom";
import BackBoutton from "../properties/BackBoutton";

import {
  Search,
  ShieldCheck,
  Users,
  Smartphone,
  MapPin,
  CalendarCheck,
  CreditCard,
  Info,
} from "lucide-react";

export default function FaqPage() {
  const faqs = [
    {
      icon: Search,
      question: "كيف أبحث بسهولة عن العقار المناسب؟",
      answer:
        "يمكنك استخدام نظام البحث المتقدم مع فلاتر ذكية لتحديد المحافظة، نوع العقار، السعر، والمميزات المطلوبة.",
    },
    {
      icon: ShieldCheck,
      question: "هل العقارات على المنصة موثوقة؟",
      answer:
        "نعم، جميع العقارات يتم التحقق منها بدقة لضمان المصداقية ومنع أي محاولات احتيال.",
    },
    {
      icon: Users,
      question: "هل يوجد مستشارون عقاريون لمساعدتي؟",
      answer:
        "لدينا مستشارون محترفون لمرافقتك في كل خطوة حتى اختيار وشراء العقار المناسب.",
    },
    {
      icon: Smartphone,
      question: "هل أستطيع استخدام الموقع على الموبايل؟",
      answer:
        "نعم، المنصة متوافقة مع جميع الأجهزة، سواء موبايل أو تابلت أو كمبيوتر.",
    },
    {
      icon: MapPin,
      question: "هل يمكنني معرفة موقع العقار بسهولة؟",
      answer:
        "يمكنك عرض موقع كل عقار على الخريطة ورؤية المناطق القريبة والخدمات المحيطة.",
    },
    {
      icon: CalendarCheck,
      question: "هل يمكنني حجز زيارة للعقار؟",
      answer:
        "نعم، يمكنك تحديد مواعيد الزيارة مباشرة من المنصة والتواصل مع المستشارين.",
    },
    {
      icon: CreditCard,
      question: "ما هي طرق الدفع المتاحة؟",
      answer:
        "نوفر عدة طرق دفع آمنة تشمل الدفع النقدي، التحويل البنكي، وأحيانًا التقسيط حسب العقار.",
    },
    {
      icon: Info,
      question: "هل توجد معلومات تفصيلية لكل عقار؟",
      answer:
        "نعم، كل عقار يحتوي على وصف مفصل، صور، مميزات، ومساحة، وعدد الغرف والحمامات.",
    },
    {
      icon: Users,
      question: "هل يمكنني التواصل مع صاحب العقار مباشرة؟",
      answer:
        "نعم، يمكنك إرسال رسائل آمنة من خلال المنصة دون الحاجة لمشاركة معلومات شخصية.",
    },
    {
      icon: ShieldCheck,
      question: "كيف تضمنون الأمان والخصوصية؟",
      answer:
        "المنصة تستخدم تقنيات حماية عالية لضمان أمان بيانات المستخدمين والحفاظ على خصوصيتهم.",
    },
    {
      icon: Search,
      question: "هل يوجد دعم فني؟",
      answer:
        "نعم، يمكنك التواصل مع فريق الدعم عبر الدردشة المباشرة أو البريد الإلكتروني.",
    },
    {
      icon: Users,
      question: "هل يمكنني تعديل بيانات حسابي؟",
      answer: "نعم، يمكنك تعديل الاسم والبريد وكلمة المرور من صفحة الإعدادات.",
    },
    {
      icon: Smartphone,
      question: "هل يمكنني استخدام الموقع بدون حساب؟",
      answer:
        "يمكنك التصفح، لكن لإجراء عمليات حجز أو مراسلة البائعين تحتاج تسجيل دخول.",
    },
    {
      icon: MapPin,
      question: "هل يمكنني مشاهدة أكثر من عقار في نفس الوقت؟",
      answer:
        "نعم، يمكنك فتح أكثر من إعلان في تبويبات مختلفة أو مقارنة العقارات.",
    },
    {
      icon: CalendarCheck,
      question: "هل يمكنني إضافة أكثر من عقار؟",
      answer:
        "نعم، يمكن للبائع إضافة أي عدد من العقارات مع إدارة كل إعلان بشكل منفصل.",
    },
    {
      icon: CreditCard,
      question: "هل يوجد تطبيق للهاتف؟",
      answer: "نعم، لدينا تطبيق للـ iOS و Android لتحسين تجربة المستخدم.",
    },
    {
      icon: Info,
      question: "هل يمكنني البحث بحسب السعر؟",
      answer: "يمكنك استخدام فلاتر السعر لتحديد الحد الأعلى والأدنى للعقار.",
    },
    {
      icon: Users,
      question: "هل يمكنني حفظ العقارات المفضلة؟",
      answer: "نعم، يوجد زر حفظ في كل إعلان لإضافة العقار إلى المفضلة.",
    },
    {
      icon: ShieldCheck,
      question: "كيف يتم تأكيد ملكية العقار؟",
      answer: "نطلب من البائعين مستندات تثبت ملكيتهم قبل نشر الإعلان.",
    },
    {
      icon: Search,
      question: "هل يوجد إمكانية المقارنة بين العقارات؟",
      answer: "نعم، يمكنك مقارنة الخصائص والمميزات لكل عقار في صفحة واحدة.",
    },
    {
      icon: Users,
      question: "هل يمكنني معرفة تاريخ الإعلان؟",
      answer: "نعم، كل إعلان يظهر تاريخ نشره ووقت التحديث الأخير.",
    },
    {
      icon: Smartphone,
      question: "هل الموقع يدعم اللغة الإنجليزية؟",
      answer: "نعم، يمكن تغيير لغة الموقع من إعدادات الحساب.",
    },
    {
      icon: MapPin,
      question: "هل يمكنني الترتيب بحسب المساحة؟",
      answer:
        "يمكنك استخدام فلتر المساحة لترتيب العقارات من الأصغر للأكبر أو العكس.",
    },
    {
      icon: CalendarCheck,
      question: "هل توجد عروض خاصة؟",
      answer: "نعم، بعض العقارات تحتوي على عروض حصرية أو تخفيضات مؤقتة.",
    },
    {
      icon: CreditCard,
      question: "هل يمكنني التواصل مع الوسيط؟",
      answer: "نعم، يمكن التواصل مع المستشارين العقاريين مباشرة عبر المنصة.",
    },
    {
      icon: Info,
      question: "هل يمكنني حذف الإعلان بعد النشر؟",
      answer: "نعم، يمكن للبائع حذف أو تعديل الإعلان في أي وقت.",
    },
    {
      icon: Users,
      question: "هل هناك إشعارات للزوار؟",
      answer: "نعم، تتلقى إشعارات عند الرد على الرسائل أو طلبات الحجز.",
    },
    {
      icon: ShieldCheck,
      question: "هل يمكنني طباعة تفاصيل العقار؟",
      answer: "نعم، يمكن طباعة وصف العقار والصور مباشرة من صفحة الإعلان.",
    },
    {
      icon: Search,
      question: "هل يمكنني البحث بحسب النوع؟",
      answer: "يمكنك فلترة العقارات حسب شقة، فيلا، أرض، أو تجاري.",
    },
    {
      icon: CalendarCheck,
      question: "هل يمكنني مشاركة العقار على وسائل التواصل؟",
      answer: "نعم، يوجد أزرار مشاركة لكل إعلان على الفيسبوك، تويتر، وواتساب.",
    },
    {
      icon: Users,
      question: "هل يوجد مستشارون عقاريون لمساعدتي؟",
      answer:
        "لدينا مستشارون محترفون لمرافقتك في كل خطوة حتى اختيار وشراء العقار المناسب.",
    },
    {
      icon: Smartphone,
      question: "هل أستطيع استخدام الموقع على الموبايل؟",
      answer:
        "نعم، المنصة متوافقة مع جميع الأجهزة، سواء موبايل أو تابلت أو كمبيوتر.",
    },
    {
      icon: MapPin,
      question: "هل يمكنني معرفة موقع العقار بسهولة؟",
      answer:
        "يمكنك عرض موقع كل عقار على الخريطة ورؤية المناطق القريبة والخدمات المحيطة.",
    },
    {
      icon: CalendarCheck,
      question: "هل يمكنني حجز زيارة للعقار؟",
      answer:
        "نعم، يمكنك تحديد مواعيد الزيارة مباشرة من المنصة والتواصل مع المستشارين.",
    },
    {
      icon: CreditCard,
      question: "ما هي طرق الدفع المتاحة؟",
      answer:
        "نوفر عدة طرق دفع آمنة تشمل الدفع النقدي، التحويل البنكي، وأحيانًا التقسيط حسب العقار.",
    },
    {
      icon: Info,
      question: "هل توجد معلومات تفصيلية لكل عقار؟",
      answer:
        "نعم، كل عقار يحتوي على وصف مفصل، صور، مميزات، ومساحة، وعدد الغرف والحمامات.",
    },
    {
      icon: Users,
      question: "هل يمكنني التواصل مع صاحب العقار مباشرة؟",
      answer:
        "نعم، يمكنك إرسال رسائل آمنة من خلال المنصة دون الحاجة لمشاركة معلومات شخصية.",
    },
    {
      icon: ShieldCheck,
      question: "كيف تضمنون الأمان والخصوصية؟",
      answer:
        "المنصة تستخدم تقنيات حماية عالية لضمان أمان بيانات المستخدمين والحفاظ على خصوصيتهم.",
    },
  ];

  return (
    <div className="w-full min-h-screen py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          الأسئلة الشائعة
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {faqs.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition flex gap-4 items-start"
              >
                <div className="p-3 bg-orange-100 rounded-full text-orange-600">
                  <Icon size={24} />
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-2">{item.question}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <Link to={"/faqPage"}>
          <BackBoutton
            className="bg-orange-300 w-full mt-10
           text-orange-600 border-orange-300
            hover:bg-orange-200 text-white text-3xl font-bold py-2 px-3"
            title="جميع الاساله الشائعه"
            //   icon={icon}
          />
        </Link>
      </div>
    </div>
  );
}
