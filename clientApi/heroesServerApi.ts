import { API_BASE_URL } from "./apiConfig";
import { ApiResponse } from "@/models/admin";
import { PaginatedHeroesData } from "@/models/hero";

const EMPTY_HEROES: PaginatedHeroesData = {
  items: [],
  pageNumber: 1,
  totalPages: 1,
  totalCount: 0,
  hasPreviousPage: false,
  hasNextPage: false,
};

export async function getHeroesServer(
  language: string
): Promise<PaginatedHeroesData> {
  try {
    const url = new URL("/api/heroes", API_BASE_URL);
    url.searchParams.set("Language", language || "en");
    url.searchParams.set("PageNumber", "1");
    url.searchParams.set("PageSize", "20");

    const response = await fetch(url.toString(), {
      headers: {
        "Accept-Language": language || "en",
      },
      next: {
        revalidate: 3600,
        tags: ["heroes"],
      },
    });

    if (!response.ok) {
      return EMPTY_HEROES;
    }

    const json = (await response.json()) as ApiResponse<PaginatedHeroesData>;
    return json?.data ?? EMPTY_HEROES;
  } catch {
    return EMPTY_HEROES;
  }
}
