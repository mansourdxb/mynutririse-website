import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { ArticlePage, articleMetadata } from "../ArticlePage";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/ramadan-nutrition-guide">): Promise<Metadata> {
  return articleMetadata((await params).lang as Locale, "ramadan-nutrition-guide");
}

export default async function RamadanGuidePost({ params }: PageProps<"/[lang]/blog/ramadan-nutrition-guide">) {
  return <ArticlePage lang={(await params).lang as Locale} slug="ramadan-nutrition-guide" />;
}
