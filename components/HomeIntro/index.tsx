import Image from "next/image";
import type { HomeData } from "../../data/data";
import { SectionTitle } from "../SectionTitle";

function calculateAge(
  birthYear: number,
  birthMonth: number,
  birthDay: number,
): number {
  const currentDay = new Date();
  let age = currentDay.getFullYear() - birthYear;
  const currentMonth = currentDay.getMonth() + 1;
  if (
    currentMonth < birthMonth ||
    (currentMonth === birthMonth && currentDay.getDate() < birthDay)
  ) {
    age--;
  }
  return age;
}

export function HomeIntro({ data }: { data: HomeData }) {
  return (
    <div className="home">
      <div className="home__intro">
        <SectionTitle title="Portfolio" type="h1" />
        <div className="home__intro__text">
          <p className="home__intro__text__para">{data.text[0]}</p>
          <p className="home__intro__text__para">{data.text[1]}</p>
          <p className="home__intro__text__para">{data.text[2]}</p>
          <p className="home__intro__text__para">
            <span className="home__intro__text__para--icon" />
            {data.text[3]}
          </p>
        </div>
      </div>
      <div className="home__profil">
        <div className="home__profil__card" id="home__profil__card">
          <div className="home__profil__card__me">
            <div className="home__profil__card__me__container">
              <div className="home__profil__card__me__container__inner">
                <Image
                  className="home__profil__card__me__container__inner--circle"
                  alt="Green circle use as background for profil picture"
                  src="/static/images/PP-bg.png"
                  width={380}
                  height={380}
                  priority
                />
                <Image
                  className="home__profil__card__me__container__inner--img"
                  alt="Portrait of Matthieu Munoz"
                  src="/static/images/matthieu-nobg.png"
                  width={501}
                  height={498}
                  priority
                />
              </div>
            </div>
            <div className="home__profil__card__me__divider" />
            <div className="home__profil__card__me__name">Matthieu</div>
            <div className="home__profil__card__me__title">
              {calculateAge(1997, 5, 14)}
              {data.profil.info}
            </div>
            <div className="home__profil__card__me__title">
              matthieu.munoz.pro@gmail.com
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
