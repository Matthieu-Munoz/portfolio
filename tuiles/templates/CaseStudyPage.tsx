import { notFound } from "next/navigation";
import {
  caseStudyBySlug,
  type Locale,
  projectBySlug,
  routes,
} from "../../content";
import {
  CaseStudyBody,
  CaseStudyHeader,
  NextProject,
} from "../patterns/CaseStudy";
import { SiteChrome } from "../patterns/SiteChrome";

/** A case study page. It ends on the next project, then the contact band. Calls notFound() for an unknown slug. */
export function CaseStudyPage({
  locale,
  slug,
  base = "",
}: {
  locale: Locale;
  slug: string;
  base?: string;
}) {
  const project = projectBySlug(slug);
  const study = caseStudyBySlug(slug);
  if (!project || !study) notFound();
  const next = projectBySlug(study.next);
  const r = routes(locale, base);
  return (
    <SiteChrome
      locale={locale}
      otherHref={r.other({ project: slug })}
      base={base}
    >
      <article>
        <CaseStudyHeader
          locale={locale}
          project={project}
          study={study}
          routes={r}
        />
        <CaseStudyBody locale={locale} study={study} />
      </article>
      {next ? <NextProject locale={locale} project={next} routes={r} /> : null}
    </SiteChrome>
  );
}
