import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createHero,
  deleteHero,
  getHeroById,
  getHeroes,
  updateHero,
  updateHeroDisplayOrder,
} from "@/clientApi/heroesApi";
import {
  CreateHeroInput,
  HeroesQueryParams,
  PaginatedHeroesData,
  UpdateHeroDisplayOrderDto,
  UpdateHeroInput,
} from "@/models/hero";
import { extractErrorMessage } from "@/shared/utils/errorHandler";
import { revalidateHeroesCache } from "./revalidateHeroesAction";

export const HEROES_QUERY_KEY = ["heroes"] as const;

export function useHeroesQuery(
  params?: HeroesQueryParams,
  initialData?: PaginatedHeroesData
) {
  return useQuery({
    queryKey: [...HEROES_QUERY_KEY, params],
    queryFn: () => getHeroes(params),
    initialData,
    staleTime: 60_000,
  });
}

export function useHeroDetailQuery(id: number | null, enabled = true) {
  return useQuery({
    queryKey: [...HEROES_QUERY_KEY, "detail", id],
    queryFn: () => getHeroById(id as number),
    enabled: Boolean(id && id > 0 && enabled),
  });
}

export function useCreateHeroMutation(onSuccessCallback?: () => void) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateHeroInput) => createHero(input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: HEROES_QUERY_KEY,
          refetchType: "all",
        }),
        revalidateHeroesCache(),
      ]);
      toast.success("Hero slide created successfully.");
      onSuccessCallback?.();
    },
    onError: (error) => {
      toast.error(extractErrorMessage(error, "Failed to create hero slide."));
    },
  });
}

export function useUpdateHeroMutation(onSuccessCallback?: () => void) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateHeroInput) => updateHero(input),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: HEROES_QUERY_KEY,
          refetchType: "all",
        }),
        revalidateHeroesCache(),
      ]);
      toast.success("Hero slide updated successfully.");
      onSuccessCallback?.();
    },
    onError: (error) => {
      toast.error(extractErrorMessage(error, "Failed to update hero slide."));
    },
  });
}

export function useDeleteHeroMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteHero(id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: HEROES_QUERY_KEY,
          refetchType: "all",
        }),
        revalidateHeroesCache(),
      ]);
      toast.success("Hero slide deleted successfully.");
    },
    onError: (error) => {
      toast.error(extractErrorMessage(error, "Failed to delete hero slide."));
    },
  });
}

export function useUpdateHeroDisplayOrderMutation(
  onSuccessCallback?: () => void
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateHeroDisplayOrderDto) =>
      updateHeroDisplayOrder(payload),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: HEROES_QUERY_KEY,
          refetchType: "all",
        }),
        revalidateHeroesCache(),
      ]);
      toast.success("Hero display order saved.");
      onSuccessCallback?.();
    },
    onError: (error) => {
      toast.error(
        extractErrorMessage(error, "Failed to save hero display order.")
      );
    },
  });
}
