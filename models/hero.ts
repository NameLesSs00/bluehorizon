export interface HeroLocalizedText {
  en: string;
  ar: string;
  de: string;
  ru: string;
}

export interface HeroListItem {
  id: number;
  imageUrl: string;
  displayOrder: number;
  title: string;
  description: string;
}

export interface HeroDetailItem {
  id: number;
  imageUrl: string;
  displayOrder: number;
  title: HeroLocalizedText;
  description: HeroLocalizedText;
  createdAt?: string;
  createdBy?: string;
  updatedAt?: string;
  updatedBy?: string;
}

export interface HeroesQueryParams {
  Language?: string;
  PageNumber?: number;
  PageSize?: number;
}

export interface PaginatedHeroesData {
  items: HeroListItem[];
  pageNumber: number;
  totalPages: number;
  totalCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface CreateHeroInput {
  image: File;
  title: HeroLocalizedText;
  description: HeroLocalizedText;
  displayOrder: number;
}

export interface UpdateHeroInput {
  id: number;
  image?: File | null;
  title: HeroLocalizedText;
  description: HeroLocalizedText;
  displayOrder: number;
}

export interface HeroDisplayOrderItem {
  imageId: number;
  record: number;
}

export interface UpdateHeroDisplayOrderDto {
  items: HeroDisplayOrderItem[];
}
