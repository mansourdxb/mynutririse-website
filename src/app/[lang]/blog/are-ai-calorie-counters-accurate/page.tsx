import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { ArticlePage, articleMetadata } from "../ArticlePage";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/are-ai-calorie-counters-accurate">): Promise<Metadata> {
  return articleMetadata((await params).lang as Locale, "are-ai-calorie-counters-accurate");
}

export default async function AiAccuracyPost({ params }: PageProps<"/[lang]/blog/are-ai-calorie-counters-accurate">) {
  return <ArticlePage lang={(await params).lang as Locale} slug="are-ai-calorie-counters-accurate" />;
}
