import type { Metadata } from "next";
import { ToolPage, toolMetadata } from "@/components/tools/ToolPage";
import type { Locale } from "@/i18n/config";

export async function generateMetadata({ params }: PageProps<"/[lang]/tools/calories-burned-calculator">): Promise<Metadata> {
  return toolMetadata((await params).lang as Locale, "burned");
}

export default async function CaloriesBurnedCalculatorPage({ params }: PageProps<"/[lang]/tools/calories-burned-calculator">) {
  const lang = (await params).lang as Locale;
  return <ToolPage lang={lang} toolKey="burned" />;
}
