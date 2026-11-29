import { apiClient, ApiResponse } from "./apiConfig";
import {
  CreateHeroInput,
  HeroDetailItem,
  HeroesQueryParams,
  PaginatedHeroesData,
  UpdateHeroDisplayOrderDto,
  UpdateHeroInput,
} from "@/models/hero";

function appendLocalizedFields(
  formData: FormData,
  prefix: "Title" | "Description",
  values: { en: string; ar: string; de: string; ru: string }
) {
  formData.append(`${prefix}.En`, values.en);
  formData.append(`${prefix}.Ar`, values.ar);
  formData.append(`${prefix}.De`, values.de);
  formData.append(`${prefix}.Ru`, values.ru);
}

export async function getHeroes(
  params?: HeroesQueryParams
): Promise<PaginatedHeroesData> {
  const language = params?.Language || "en";
  const response = await apiClient.get<ApiResponse<PaginatedHeroesData>>(
    "/api/heroes",
    {
      params: {
        Language: language,
        PageNumber: params?.PageNumber ?? 1,
        PageSize: params?.PageSize ?? 20,
      },
      headers: {
        "Accept-Language": language,
      },
    }
  );

  if (response.data?.data) {
    return response.data.data;
  }

  return {
    items: [],
    pageNumber: 1,
    totalPages: 1,
    totalCount: 0,
    hasPreviousPage: false,
    hasNextPage: false,
  };
}

export async function getHeroById(id: number): Promise<HeroDetailItem> {
  const response = await apiClient.get<
    ApiResponse<HeroDetailItem> | HeroDetailItem
  >(`/api/heroes/${id}`);

  const payload = response.data;
  if (payload && typeof payload === "object" && "data" in payload && payload.data) {
    return payload.data;
  }
  return payload as HeroDetailItem;
}

export async function createHero(
  input: CreateHeroInput
): Promise<HeroDetailItem> {
  const formData = new FormData();
  formData.append("Image", input.image);
  appendLocalizedFields(formData, "Title", input.title);
  appendLocalizedFields(formData, "Description", input.description);
  formData.append("DisplayOrder", String(input.displayOrder));

  const response = await apiClient.post<ApiResponse<HeroDetailItem>>(
    "/api/heroes",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data.data;
}

export async function updateHero(
  input: UpdateHeroInput
): Promise<HeroDetailItem> {
  const formData = new FormData();
  formData.append("Id", String(input.id));
  if (input.image) {
    formData.append("Image", input.image);
  }
  appendLocalizedFields(formData, "Title", input.title);
  appendLocalizedFields(formData, "Description", input.description);
  formData.append("DisplayOrder", String(input.displayOrder));

  const response = await apiClient.put<ApiResponse<HeroDetailItem>>(
    `/api/heroes/${input.id}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data.data;
}

export async function deleteHero(id: number): Promise<boolean> {
  const response = await apiClient.delete<ApiResponse<boolean>>(
    `/api/heroes/${id}`
  );
  return response.data.data;
}

export async function updateHeroDisplayOrder(
  payload: UpdateHeroDisplayOrderDto
): Promise<boolean> {
  const response = await apiClient.put<ApiResponse<boolean>>(
    "/api/heroes/display-order",
    payload
  );
  return response.data.data;
}
