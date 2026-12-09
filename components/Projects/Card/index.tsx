"use client";

import DOMPurify from "dompurify";
import Image from "next/image";
import { useAppContext } from "../../../context/state";
import type { ProjectItem, ProjectsData } from "../../../data/data";

function sanitizeHtml(html: string): string {
  return typeof window !== "undefined" ? DOMPurify.sanitize(html) : html;
}

export function Card({
  project,
  data,
}: {
  project: ProjectItem;
  data: ProjectsData;
}) {
  const { app, projects } = useAppContext();
  const { title, url, img_mobil, img_deskot, desc, moreInfo } = project;
  const hasExternalUrl = Boolean(url && url !== "#");

  const handleModal = () => {
    projects.setProject(project);
    app.toggleModal("projectinfo");
  };

  const handleOpenProject = () => {
    if (hasExternalUrl) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="card">
      {/* biome-ignore lint/a11y/noStaticElementInteractions: preserves existing clickable project preview container */}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: title anchor right below provides accessible keyboard link */}
      <div className="card__imgs" onClick={handleOpenProject}>
        <Image
          alt={`mobile vue of project ${title}`}
          src={img_mobil}
          width={175}
          height={264}
        />
        <Image
          alt={`desktop vue of project ${title}`}
          src={img_deskot}
          width={350}
          height={247}
        />
      </div>
      {hasExternalUrl ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="card__link"
        >
          {title}
        </a>
      ) : (
        <span className="card__link">{title}</span>
      )}
      <div className="card__sep" />
      <div
        className="card__desc"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(desc) }}
      />
      {moreInfo && (
        <button type="button" className="card__modal" onClick={handleModal}>
          {data.about}
        </button>
      )}
    </div>
  );
}
