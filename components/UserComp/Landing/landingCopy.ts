import type { SupportedLocale } from "@/features/i18n/i18nConfig";

export function getLandingCopy(locale: string) {
  if (locale === "ar") {
    return {
      navCta: "احجز استشارة",
      eyebrow: "عروض العقارات المتاحة في الغردقة",
      heading: "شقق على البحر الأحمر",
      description:
        "شاهد المشروعات المتاحة، واطلب خيارات تناسب ميزانيتك وخطة شرائك.",
      name: "الاسم",
      phone: "رقم الهاتف",
      email: "البريد الإلكتروني",
      budget: "ميزانية الشراء",
      timeframe: "موعد الشراء المتوقع",
      submit: "اطلب استشارة عقارية",
      submitting: "جارٍ الإرسال...",
      success: "تم إرسال طلبك بنجاح",
      whatsapp: "تواصل عبر واتساب",
      viewProperties: "عرض العقارات",
      consultation: "احصل على استشارة",
      privacy: "بإرسال هذه البيانات، أنت توافق على التواصل معك بخصوص طلبك.",
      budgetOptions: ["أقل من 100 ألف دولار", "100-250 ألف دولار", "250-500 ألف دولار", "أكثر من 500 ألف دولار"],
      timeframeOptions: ["خلال شهر", "خلال 3 أشهر", "خلال 6 أشهر", "أثناء العام القادم"],
      featuredEyebrow: "فرص مختارة",
      featuredHeading: "مشروعات عقارية مميزة",
      featuredDescription: "مجموعة متنوعة من الخيارات بعروض وأسعار وخطط سداد مختلفة.",
      viewProject: "عرض المشروع",
      startingFrom: "يبدأ من",
      priceOnRequest: "السعر عند الطلب",
      catalogueEyebrow: "دليل العقارات الكامل",
      catalogueHeading: "تبحث عن المزيد؟",
      catalogueDescription:
        "اترك بياناتك أو تحدث معنا عبر واتساب لتحصل على دليل العقارات الكامل والخيارات المتاحة.",
      aboutEyebrow: "لماذا بلو هورايزون",
      aboutHeading: "خبرة محلية ودعم يبدأ من الاختيار وينتهي بامتلاك العقار",
      aboutDescription:
        "نساعدك على المقارنة بين المشروعات والمواقع وخطط السداد، ونقدم لك خيارات عقارية مدروسة تناسب احتياجاتك.",
      reviewEyebrow: "ثقة عملائنا",
      reviewHeading: "تجارب حقيقية تصنع الثقة",
      faqHeading: "أسئلة شائعة",
      finalHeading: "جاهز لاتخاذ خطوتك العقارية القادمة؟",
      finalDescription: "تحدث مع مستشار عقاري أو اطلب عرضًا يناسب ميزانيتك.",
      finalCta: "ابدأ الآن",
    };
  }

  return {
    navCta: "Book a consultation",
    eyebrow: "Current property offers in Hurghada",
    heading: "Apartments by the Red Sea",
    description:
      "View available developments and request property options that match your budget and purchase plan.",
    name: "Name",
    phone: "Phone number",
    email: "Email",
    budget: "Purchase budget",
    timeframe: "Expected purchase timeframe",
    submit: "Request a property consultation",
    submitting: "Submitting...",
    success: "Your enquiry was sent successfully",
    whatsapp: "Chat on WhatsApp",
    viewProperties: "View Properties",
    consultation: "Get a consultation",
    privacy: "By submitting, you agree to be contacted about your enquiry.",
    budgetOptions: ["Under $100K", "$100K - $250K", "$250K - $500K", "Above $500K"],
    timeframeOptions: ["Within 1 month", "Within 3 months", "Within 6 months", "Within 12 months"],
    featuredEyebrow: "Featured properties",
    featuredHeading: "Featured projects",
    featuredDescription:
      "Explore a balanced selection of options with flexible pricing and payment plans.",
    viewProject: "View project",
    startingFrom: "Starting from",
    priceOnRequest: "Price on request",
    catalogueEyebrow: "Complete property catalogue",
    catalogueHeading: "Looking for more properties?",
    catalogueDescription:
      "Leave your details or message us on WhatsApp to receive our full catalogue and available options.",
    aboutEyebrow: "Why Blue Horizon",
    aboutHeading: "Local expertise and support from selection to ownership",
    aboutDescription:
      "We help you compare locations, developments, facilities, and payment plans to make a confident property decision.",
    reviewEyebrow: "Client confidence",
    reviewHeading: "Real experiences build trust",
    faqHeading: "Frequently asked questions",
    finalHeading: "Ready for your next property move?",
    finalDescription: "Speak with a real estate advisor or request options for your budget.",
    finalCta: "Start now",
  };
}

export type LandingCopy = ReturnType<typeof getLandingCopy>;
