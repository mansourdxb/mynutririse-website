import type { Messages } from "@/i18n/messages";

/** Section 3: the three real steps from download to following a plan. */
export function HomeSteps({ t }: { t: Messages["home"]["steps"] }) {
  return (
    <section className="border-y border-line bg-surface py-16 md:py-20">
      <div className="container-page">
        <p className="eyebrow mb-3">{t.eyebrow}</p>
        <h2 className="text-h3 text-ink">{t.title}</h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {t.items.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft font-display text-base font-bold text-accent-strong"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-2">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
