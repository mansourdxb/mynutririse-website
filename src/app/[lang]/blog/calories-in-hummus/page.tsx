import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { ArticlePage, articleMetadata } from "../ArticlePage";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/calories-in-hummus">): Promise<Metadata> {
  return articleMetadata((await params).lang as Locale, "calories-in-hummus");
}

export default async function HummusCaloriesPost({ params }: PageProps<"/[lang]/blog/calories-in-hummus">) {
  return <ArticlePage lang={(await params).lang as Locale} slug="calories-in-hummus" />;
}
