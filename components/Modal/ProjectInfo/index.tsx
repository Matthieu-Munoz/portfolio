"use client";

import DOMPurify from "dompurify";
import Image from "next/image";
import { useAppContext } from "../../../context/state";
import { data } from "../../../data/data";

function sanitizeHtml(html: string | undefined): string {
  if (!html) return "";
  return typeof window !== "undefined" ? DOMPurify.sanitize(html) : html;
}

export function ProjectInfo() {
  const { app, projects } = useAppContext();
  const displayedData = data[0][app.language];
  const currentProject = projects.project;

  if (!currentProject) {
    return null;
  }

  const hasExternalUrl = Boolean(
    currentProject.url && currentProject.url !== "#",
  );

  return (
    <div className="projectinfo">
      {currentProject.logo &&
        (hasExternalUrl ? (
          <a
            href={currentProject.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              alt={`logo of ${currentProject.title}`}
              src={currentProject.logo}
              width={120}
              height={120}
              className="projectinfo__logo"
            />
          </a>
        ) : (
          <Image
            alt={`logo of ${currentProject.title}`}
            src={currentProject.logo}
            width={120}
            height={120}
            className="projectinfo__logo"
          />
        ))}
      <div className="projectinfo__sep" />
      <div className="projectinfo__ctn">
        <div className="projectinfo__ctn__info projectinfo__ctn__info--desc">
          <h3 className="projectinfo__ctn__info__title">Description :</h3>
          <div
            className="projectinfo__ctn__info__text"
            dangerouslySetInnerHTML={{
              __html: sanitizeHtml(currentProject.descSupp),
            }}
          />
        </div>
        <div className="projectinfo__ctn__info projectinfo__ctn__info--proj">
          <h3 className="projectinfo__ctn__info__title">
            {displayedData.projects.title}
          </h3>
          <div className="projectinfo__ctn__info__text">
            {currentProject.github && (
              <div className="projectinfo__ctn__info__text__para">
                <h4 className="projectinfo__ctn__info__text__subtitle">
                  Code :
                </h4>
                <a
                  className="projectinfo__ctn__info__text__link"
                  href={currentProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {displayedData.projects.github}
                </a>
              </div>
            )}
            <div className="projectinfo__ctn__info__text__para">
              <h4 className="projectinfo__ctn__info__text__subtitle">
                {displayedData.projects.date}
              </h4>
              <span
                dangerouslySetInnerHTML={{
                  __html: sanitizeHtml(currentProject.date),
                }}
              />
            </div>
            <div className="projectinfo__ctn__info__text__para">
              <h4 className="projectinfo__ctn__info__text__subtitle">
                {displayedData.projects.context}
              </h4>
              <span
                dangerouslySetInnerHTML={{
                  __html: sanitizeHtml(currentProject.context),
                }}
              />
            </div>
            <div className="projectinfo__ctn__info__text__para">
              <h4 className="projectinfo__ctn__info__text__subtitle">
                {displayedData.projects.skills}
              </h4>
              <div className="projectinfo__ctn__info__text__skills">
                {currentProject.skills?.map((skill) => (
                  <span
                    className="projectinfo__ctn__info__text__skills__skill"
                    key={skill}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
