import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { ArticlePage, articleMetadata } from "../ArticlePage";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/calories-in-shawarma">): Promise<Metadata> {
  return articleMetadata((await params).lang as Locale, "calories-in-shawarma");
}

export default async function ShawarmaCaloriesPost({ params }: PageProps<"/[lang]/blog/calories-in-shawarma">) {
  return <ArticlePage lang={(await params).lang as Locale} slug="calories-in-shawarma" />;
}
