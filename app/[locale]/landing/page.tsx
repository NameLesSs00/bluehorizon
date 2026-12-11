import type { Metadata } from "next";
import LandingPage from "@/components/UserComp/Landing/LandingPage";
import { buildPageMetadata } from "@/shared/utils/seoMetadata";
import { getHeroesServer } from "@/clientApi/heroesServerApi";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;

  const copy =
    locale === "ar"
      ? {
          title: "بلو هورايزون | عقارات فاخرة وفرص استثمارية في الغردقة",
          description:
            "اكتشف المشروعات والعقارات الفاخرة في الغردقة والبحر الأحمر، وتواصل مع مستشار عقاري للحصول على عرض مناسب.",
        }
      : {
          title: "Blue Horizon | Premium Homes & Investment Opportunities",
          description:
            "Discover luxury properties and investment opportunities in Hurghada and the Red Sea with Blue Horizon Real Estate.",
        };

  return buildPageMetadata({
    title: copy.title,
    description: copy.description,
    locale,
    path: "/landing",
  });
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  const initialHeroes = await getHeroesServer(locale);

  return <LandingPage locale={locale} initialHeroes={initialHeroes} />;
}
