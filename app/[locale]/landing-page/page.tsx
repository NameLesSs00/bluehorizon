import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getHeroesServer } from "@/clientApi/heroesServerApi";
import LandingPage from "@/components/UserComp/Landing/LandingPage";
import { buildPageMetadata } from "@/shared/utils/seoMetadata";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;

  if (locale !== "en" && locale !== "ar") {
    return {};
  }

  const copy =
    locale === "ar"
      ? {
          title: "بلو هورايزون | عقارات الغردقة وخطط سداد مرنة",
          description:
            "اكتشف أفضل المشاريع السكنية والمنتجعات في الغردقة والبحر الأحمر بأسعار المطور وخطط تقسيط مرنة.",
        }
      : {
          title: "Blue Horizon | Hurghada Properties & Flexible Payment Plans",
          description:
            "Explore verified Standard, Mid-Range, and Premium developments in Hurghada with flexible installments and direct developer pricing.",
        };

  return buildPageMetadata({
    title: copy.title,
    description: copy.description,
    locale,
    path: "/landing-page",
  });
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;

  if (locale !== "en" && locale !== "ar") {
    notFound();
  }

  const initialHeroes = await getHeroesServer(locale);

  return <LandingPage initialHeroes={initialHeroes} />;
}
