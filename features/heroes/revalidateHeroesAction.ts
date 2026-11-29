"use server";

import { revalidateTag } from "next/cache";

export async function revalidateHeroesCache() {
  revalidateTag("heroes", { expire: 0 });
}
