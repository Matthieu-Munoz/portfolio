import { type Locale, pick, type Routes, site, timeline } from "../../content";
import { CareerDrawing } from "../components/CareerDrawing";
import { CareerList } from "../components/CareerList";
import { Section } from "../components/Layout";
import styles from "./patterns.module.css";

/** The axis: from the baccalauréat to the end of the current year. */
const FROM = 2012;
const TO = 2027;
const YEARS = [2012, 2015, 2017, 2021, 2023, 2025, 2027];
/** Dijon, and a new career. */
const TURN = 2021;

/** Parcours: the career drawn to scale, then told entry by entry. */
export function JourneySection({
  locale,
  routes: r,
}: {
  locale: Locale;
  routes: Routes;
}) {
  const bars = (lane: (typeof timeline)[number]["bar"]["lane"]) =>
    timeline
      .filter((e) => e.bar.lane === lane)
      .toSorted((a, b) => a.bar.from - b.bar.from)
      .map(({ bar, glaze }) => ({
        label: pick(bar.label, locale),
        from: bar.from,
        to: bar.to,
        glaze,
        below: bar.below,
        measure: bar.measure ? pick(bar.measure, locale) : undefined,
      }));
  return (
    <Section
      id={r.ids.journey}
      title={pick(site.journey.title, locale)}
      intro={pick(site.journey.intro, locale)}
    >
      <CareerDrawing
        from={FROM}
        to={TO}
        years={YEARS}
        label={pick(site.journey.drawing, locale)}
        marker={{ at: TURN, label: pick(site.journey.turn, locale) }}
        scale={{
          label: pick(site.journey.year, locale),
          name: pick(site.journey.scale, locale),
        }}
        lanes={[
          {
            label: pick(site.journey.training, locale),
            bars: bars("training"),
          },
          { label: pick(site.journey.work, locale), bars: bars("work") },
          {
            label: pick(site.journey.associations, locale),
            bars: bars("associations"),
            stacked: true,
          },
        ]}
      />
      <div className={styles.career}>
        <CareerList
          items={timeline.map((e) => ({
            period: pick(e.period, locale),
            title: pick(e.title, locale),
            org: e.org,
            place: e.place,
            text: e.text ? pick(e.text, locale) : undefined,
            glaze: e.glaze,
          }))}
        />
      </div>
    </Section>
  );
}
