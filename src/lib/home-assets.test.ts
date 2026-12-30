import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CATALOGUE_DISH_COUNT, factsFor } from "../data/facts";
import { locales } from "../i18n/config";

const root = process.cwd();
const HOME_SCREENS = ["home-today", "home-scan", "home-log", "home-plans", "home-fasting", "home-coach", "home-cuisines"];

describe("homepage assets", () => {
  it("has the official store badges in every language", () => {
    for (const lang of locales) {
      expect(existsSync(join(root, `public/badges/app-store-${lang}.svg`)), `app-store-${lang}`).toBe(true);
      expect(existsSync(join(root, `public/badges/google-play-${lang}.png`)), `google-play-${lang}`).toBe(true);
    }
  });

  it("has every homepage screenshot in every language", () => {
    for (const lang of locales) {
      for (const name of HOME_SCREENS) {
        const p = join(root, `public/screenshots/${lang}/${name}.webp`);
        expect(existsSync(p), p).toBe(true);
      }
    }
  });

  it("keeps the store URLs in one place (i18n/config.ts)", () => {
    const offenders: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const p = join(dir, name);
        if (statSync(p).isDirectory()) walk(p);
        else if (/\.tsx?$/.test(name) && !p.endsWith("i18n/config.ts") && !p.includes("i18n/compare")) {
          if (/apps\.apple\.com|play\.google\.com\/store/.test(readFileSync(p, "utf8"))) offenders.push(p);
        }
      }
    };
    walk(join(root, "src"));
    expect(offenders).toEqual([]);
  });
});

describe("catalogue dish figure", () => {
  it("rounds down, so the displayed number is always true", () => {
    expect(CATALOGUE_DISH_COUNT).toBeGreaterThanOrEqual(5000);
    expect(factsFor("en").CATALOGUE_DISHES).toBe("5,000+");
    expect(factsFor("de").CATALOGUE_DISHES).toBe("5.000+");
  });
});
