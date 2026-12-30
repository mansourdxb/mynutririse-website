import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { ArticlePage, articleMetadata } from "../ArticlePage";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/calories-in-machboos">): Promise<Metadata> {
  return articleMetadata((await params).lang as Locale, "calories-in-machboos");
}

export default async function MachboosCaloriesPost({ params }: PageProps<"/[lang]/blog/calories-in-machboos">) {
  return <ArticlePage lang={(await params).lang as Locale} slug="calories-in-machboos" />;
}
