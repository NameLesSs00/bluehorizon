import { LocalizedText } from "./faq";

export enum PropertyType {
  Apartment = 0,
  Villa = 1,
  Townhouse = 2,
  Studio = 3,
  Penthouse = 4,
  OneBedroom = 5,
  TwoBedroom = 6,
  ThreeBedroom = 7,
  Chalet = 8,
  FourBedroom = 9,
  StudioCompact = 10,
}

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  [PropertyType.Apartment]: "Apartment",
  [PropertyType.Villa]: "Villa",
  [PropertyType.Townhouse]: "Townhouse",
  [PropertyType.Studio]: "Studio",
  [PropertyType.Penthouse]: "Penthouse",
  [PropertyType.OneBedroom]: "1 Bedroom",
  [PropertyType.TwoBedroom]: "2 Bedrooms",
  [PropertyType.ThreeBedroom]: "3 Bedrooms",
  [PropertyType.Chalet]: "Chalet",
  [PropertyType.FourBedroom]: "4 Bedrooms",
  [PropertyType.StudioCompact]: "Studio (Compact)",
};

export enum MaintenanceType {
  OneTime = 0,
  Yearly = 1,
}

export const MAINTENANCE_TYPE_LABELS: Record<MaintenanceType, string> = {
  [MaintenanceType.OneTime]: "One-Time",
  [MaintenanceType.Yearly]: "Yearly",
};

export function parseMaintenanceType(
  value: string | number | null | undefined
): MaintenanceType | null {
  if (value === null || value === undefined || value === "") return null;
  if (value === MaintenanceType.OneTime || value === "0") {
    return MaintenanceType.OneTime;
  }
  if (value === MaintenanceType.Yearly || value === "1") {
    return MaintenanceType.Yearly;
  }
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase().replace(/[\s_-]/g, "");
    if (normalized === "onetime") return MaintenanceType.OneTime;
    if (normalized === "yearly") return MaintenanceType.Yearly;
  }
  return null;
}

export interface MaintenanceFieldsPayload {
  isMaintenance: boolean;
  maintenanceType: MaintenanceType | null;
  maintenanceTotalPrice: number | null;
  maintenanceYearlyPrice: number | null;
}

export function normalizeMaintenancePayload<
  T extends MaintenanceFieldsPayload,
>(payload: T): T {
  if (!payload.isMaintenance) {
    return {
      ...payload,
      isMaintenance: false,
      maintenanceType: null,
      maintenanceTotalPrice: null,
      maintenanceYearlyPrice: null,
    };
  }

  const resolvedType =
    parseMaintenanceType(payload.maintenanceType) ?? MaintenanceType.OneTime;

  if (resolvedType === MaintenanceType.Yearly) {
    return {
      ...payload,
      isMaintenance: true,
      maintenanceType: MaintenanceType.Yearly,
      maintenanceTotalPrice: null,
      maintenanceYearlyPrice:
        payload.maintenanceYearlyPrice !== null &&
        payload.maintenanceYearlyPrice !== undefined
          ? Number(payload.maintenanceYearlyPrice)
          : null,
    };
  }

  return {
    ...payload,
    isMaintenance: true,
    maintenanceType: MaintenanceType.OneTime,
    maintenanceTotalPrice:
      payload.maintenanceTotalPrice !== null &&
      payload.maintenanceTotalPrice !== undefined
        ? Number(payload.maintenanceTotalPrice)
        : null,
    maintenanceYearlyPrice: null,
  };
}

export interface ResalePrice {
  id: number;
  currency: string;
  price: number;
}

export interface ResaleImageItem {
  id: number;
  imageUrl: string;
  isPrimary: boolean;
  sortOrder: number;
}

export interface ResaleProjectRef {
  id: number;
  name: string;
  description?: string;
}

export interface ResaleServiceItem {
  id: number;
  name: string;
  icon?: string;
}

export interface ResaleItem {
  id: number;
  markerId: string;
  name: string;
  description: string;
  area: number;
  noBathRoom: number;
  noBedRoom: number;
  noKitchen: number;
  floorName: string;
  floorNumber: number;
  view: string;
  propertyType: string | PropertyType;
  isFeatured: boolean;
  isActive: boolean;
  isMaintenance?: boolean;
  maintenanceType?: string | MaintenanceType | null;
  maintenanceTotalPrice?: number | null;
  maintenanceYearlyPrice?: number | null;
  projectName?: string;
  project?: ResaleProjectRef | null;
  prices: ResalePrice[];
  imageUrls: string[];
  services: ResaleServiceItem[];
  createdBy?: string | null;
  createdAt?: string;
  updatedBy?: string | null;
  updatedAt?: string | null;
}

export interface PaginatedResalesData {
  items: ResaleItem[];
  pageNumber: number;
  totalPages: number;
  totalCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface ResalesQueryParams {
  Language?: string;
  Currency?: string;
  SearchTerm?: string;
  Search?: string;
  MinPrice?: number;
  MaxPrice?: number;
  PropertyType?: string | number;
  ProjectId?: number;
  IsFeatured?: boolean;
  IsActive?: boolean;
  ResaleUnitServiceId?: number;
  SortBy?: string;
  SortDirection?: string;
  PageNumber?: number;
  PageSize?: number;
}

export interface ResaleFormPayload {
  projectId?: number;
  name: LocalizedText;
  description: LocalizedText;
  view: LocalizedText;
  floorName: LocalizedText;
  propertyType: PropertyType;
  noBathRoom: number;
  noBedRoom: number;
  noKitchen: number;
  floorNumber: number;
  area: number;
  isFeatured: boolean;
  serviceIds: number[];
  priceUSD: number;
  isMaintenance: boolean;
  maintenanceType: MaintenanceType | null;
  maintenanceTotalPrice: number | null;
  maintenanceYearlyPrice: number | null;
}

export interface LocalizedResaleDetails {
  id: number;
  projectId?: number;
  markerId?: string;
  name: LocalizedText;
  description: LocalizedText;
  view: LocalizedText;
  floorName: LocalizedText;
  propertyType: PropertyType;
  noBathRoom: number;
  noBedRoom: number;
  noKitchen: number;
  floorNumber: number;
  area: number;
  isFeatured: boolean;
  isActive: boolean;
  serviceIds: number[];
  priceUSD: number;
  isMaintenance: boolean;
  maintenanceType: MaintenanceType | null;
  maintenanceTotalPrice: number | null;
  maintenanceYearlyPrice: number | null;
  imageUrls: string[];
}

