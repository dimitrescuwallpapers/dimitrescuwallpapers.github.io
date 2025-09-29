"use server";

import { signIn } from "@/auth";
import { revalidatePath } from "next/cache";

export const login = async (provider: string) => {
  await signIn(provider, { redirectTo: "/write-a-review" });
  revalidatePath("/write-a-review")
};