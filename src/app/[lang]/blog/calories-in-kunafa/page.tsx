import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { ArticlePage, articleMetadata } from "../ArticlePage";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/calories-in-kunafa">): Promise<Metadata> {
  return articleMetadata((await params).lang as Locale, "calories-in-kunafa");
}

export default async function KunafaCaloriesPost({ params }: PageProps<"/[lang]/blog/calories-in-kunafa">) {
  return <ArticlePage lang={(await params).lang as Locale} slug="calories-in-kunafa" />;
}
