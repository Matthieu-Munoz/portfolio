import clsx from "clsx";
import Image from "next/image";
import type { SkillsData } from "../../data/data";
import { SectionTitle } from "../SectionTitle";

export function Skills({ data }: { data: SkillsData }) {
  return (
    <div className="skills">
      <SectionTitle title={data.title} />
      <div className="skills__cards">
        {data.skillList.map((item) => (
          <div
            className={`skills__cards__card skills__cards__card--${item.class}`}
            key={item.class}
          >
            <div className="skills__cards__card--ctn">
              <div
                className="skills__cards__card__logo"
                data-skills={item.class}
              />
              <h3 className="skills__cards__card__title">{item.name}</h3>
              <div
                className={clsx("skills__cards__card__list", {
                  "skills__cards__card__list--large": item.class === "tech",
                })}
              >
                {item.skill.map((skill) => (
                  // biome-ignore lint/a11y/useAriaPropsSupportedByRole: cooltipz-css uses aria-label for tooltip content
                  <div
                    className="skills__cards__card__list__item"
                    aria-label={skill.tip}
                    data-cooltipz-dir="top"
                    key={skill.name}
                  >
                    <Image
                      className="skills__cards__card__list__item__icon"
                      alt={`${skill.name} icon`}
                      src={skill.src}
                      width={80}
                      height={80}
                    />
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
