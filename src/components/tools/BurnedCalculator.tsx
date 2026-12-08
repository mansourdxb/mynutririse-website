"use client";

import { useState } from "react";
import { formatNumber } from "@/data/facts";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { fill } from "@/i18n/rich";
import { ACTIVITY_GROUPS, activityMet, caloriesBurned, type ActivityGroup, type ActivityKey } from "@/lib/calc";
import { ResultTile } from "./BodyFields";
import { LIMITS, NumberField, TogglePills, inRange, inputClass } from "./shared";

const LB_PER_KG = 2.20462;
const MINUTES: readonly [number, number] = [1, 600];

export function BurnedCalculator({
  lang,
  t,
  s,
}: {
  lang: Locale;
  t: Messages["tools"]["burned"]["calc"];
  s: Messages["tools"]["shared"];
}) {
  const [unit, setUnit] = useState<"kg" | "lb">("kg");
  const [weight, setWeight] = useState("");
  const [minutes, setMinutes] = useState("30");
  const [activity, setActivity] = useState<ActivityKey>("walkBrisk");

  const w = parseFloat(weight);
  const m = parseFloat(minutes);
  const limits = unit === "kg" ? LIMITS.weightKg : LIMITS.weightLb;
  const kg = inRange(w, limits) ? (unit === "kg" ? w : w / LB_PER_KG) : null;
  const met = activityMet(activity);
  const result = kg && inRange(m, MINUTES) ? caloriesBurned(met, kg, m) : null;
  const perHour = kg ? caloriesBurned(met, kg, 60).total : null;
  const n = (x: number) => formatNumber(Math.round(x), lang);
  const dec = (x: number) => x.toLocaleString(lang === "ar" ? "ar-u-nu-latn" : lang, { maximumFractionDigits: 1 });

  return (
    <div className="card p-6 sm:p-8">
      <TogglePills
        options={[
          { value: "kg", label: s.units.kg },
          { value: "lb", label: s.units.lb },
        ]}
        value={unit}
        onChange={(u) => {
          setUnit(u);
          setWeight("");
        }}
        ariaLabel={t.unitsAria}
      />
      <label className="mt-6 block">
        <span className="mb-1.5 block text-sm font-medium text-ink-2">{t.activityLabel}</span>
        <select
          value={activity}
          onChange={(e) => setActivity(e.target.value as ActivityKey)}
          className={inputClass}
        >
          {(Object.keys(ACTIVITY_GROUPS) as ActivityGroup[]).map((group) => (
            <optgroup key={group} label={t.groups[group]}>
              {ACTIVITY_GROUPS[group].map((a) => (
                <option key={a.key} value={a.key}>
                  {t.activities[a.key]}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <NumberField
          label={unit === "kg" ? s.weightKg : t.weightLb}
          value={weight}
          onChange={setWeight}
          placeholder={unit === "kg" ? "70" : "155"}
          limits={limits}
          unit={unit === "kg" ? s.units.kg : s.units.lb}
          rangeError={s.rangeError}
        />
        <NumberField
          label={t.minutesLabel}
          value={minutes}
          onChange={setMinutes}
          placeholder="30"
          limits={MINUTES}
          unit={t.minutesUnit}
          rangeError={s.rangeError}
        />
      </div>

      {result && perHour ? (
        <div className="mt-6 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <ResultTile
              label={t.total}
              value={`${n(result.total)} ${s.units.kcal}`}
              note={fill(t.totalNote, { min: formatNumber(m, lang) })}
            />
            <ResultTile
              label={t.net}
              value={`${n(result.net)} ${s.units.kcal}`}
              note={t.netNote}
              tone="slate"
            />
          </div>
          <p className="text-center text-xs text-ink-3">
            {fill(t.metNote, { met: dec(met), perHour: n(perHour) })}
          </p>
        </div>
      ) : (
        <p className="mt-6 text-center text-sm text-ink-3">{t.empty}</p>
      )}
    </div>
  );
}
