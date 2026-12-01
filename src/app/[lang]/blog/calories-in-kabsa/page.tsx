import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { ArticlePage, articleMetadata } from "../ArticlePage";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/calories-in-kabsa">): Promise<Metadata> {
  return articleMetadata((await params).lang as Locale, "calories-in-kabsa");
}

export default async function KabsaCaloriesPost({ params }: PageProps<"/[lang]/blog/calories-in-kabsa">) {
  return <ArticlePage lang={(await params).lang as Locale} slug="calories-in-kabsa" />;
}
