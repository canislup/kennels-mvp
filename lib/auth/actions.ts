"use server";
import { cookies } from "next/headers";
import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";

export const signOutAction = async () => {
  const cookieStore = await cookies();

  // CASE: if kennel_session cookie exists, delete it and redirect to /login
  if (cookieStore.has("kennel_session")) {
    console.log("cookieStore contains kennel_session");
    cookieStore.delete({ name: "kennel_session", path: "/" });
    redirect({ href: "/login", locale: await getLocale() });
  }
};
