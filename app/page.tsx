import { redirect } from "next/navigation";

import { defaultLocale } from "@/lang/locales";

export default function HomePage() {
  redirect(`/${defaultLocale}`);
}
