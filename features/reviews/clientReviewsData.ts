export interface ClientReviewItem {
  id: string;
  clientName: string;
  origin: { en: string; ar: string };
  propertyBought: { en: string; ar: string };
  quote: { en: string; ar: string };
  rating: number;
  photoUrl?: string;
  videoUrl?: string;
}

export const CLIENT_REVIEWS: ClientReviewItem[] = [
  {
    id: "review-1",
    clientName: "Daniel & Sarah Weber",
    origin: { en: "Munich, Germany", ar: "ميونخ، ألمانيا" },
    propertyBought: {
      en: "2BR Sea-View Apartment, Sahl Hasheesh",
      ar: "شقة غرفتين بإطلالة بحرية، سهل حشيش",
    },
    quote: {
      en: "Blue Horizon handled every step from comparing payment plans to legal verification. We signed remotely with complete peace of mind and zero hidden fees.",
      ar: "تولى فريق بلو هورايزون كل خطوة من مقارنة خطط السداد إلى المراجعة القانونية. أتممنا التعاقد عن بُعد بكل اطمئنان وبدون أي رسوم خفية.",
    },
    rating: 5,
  },
  {
    id: "review-2",
    clientName: "Karim El-Mansoury",
    origin: { en: "Cairo, Egypt", ar: "القاهرة، مصر" },
    propertyBought: {
      en: "1BR Resort Chalet, El Mamsha",
      ar: "شاليه فندقي غرفة واحدة، الممشى السياحي",
    },
    quote: {
      en: "They matched our budget with three verified compounds in one afternoon. Their advisor negotiated a 5-year interest-free installment plan directly with the developer.",
      ar: "وفروا لنا ثلاثة مشاريع موثوقة تناسب ميزانيتنا في نفس اليوم، وتفاوض المستشار على خطة تقسيط لمدة 5 سنوات بدون فوائد مباشرة مع المطور.",
    },
    rating: 5,
  },
  {
    id: "review-3",
    clientName: "Claire & Thomas Bennett",
    origin: { en: "London, UK", ar: "لندن، المملكة المتحدة" },
    propertyBought: {
      en: "Duplex Villa, Magawish",
      ar: "فيلا دوبلكس، مجاويش",
    },
    quote: {
      en: "What stood out most was their after-sales support — from furnishing coordination to setting up seasonal rental management so our home earns year-round.",
      ar: "أكثر ما ميزهم هو خدمة ما بعد البيع، من تنسيق الفرش حتى إدارة الإيجار الموسمي ليحقق عقارنا عائداً مستمراً طوال العام.",
    },
    rating: 5,
  },
];
