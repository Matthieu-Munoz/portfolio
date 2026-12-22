import type { Metadata } from "next";
import { pageMetadata } from "@/app/_lib/meta";
import { pick, projectBySlug, projects } from "@/content";
import { CaseStudyPage } from "@/tuiles/templates/CaseStudyPage";

export const dynamicParams = false;
export const generateStaticParams = () =>
  projects.map((p) => ({ slug: p.slug }));

type Props = PageProps<"/en/projects/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return {};
  return pageMetadata(
    "en",
    { project: slug },
    {
      title: project.name,
      description: pick(project.summary, "en"),
      type: "article",
    },
  );
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <CaseStudyPage locale="en" slug={slug} />;
}
