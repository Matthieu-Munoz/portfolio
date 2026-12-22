import { pick, projectBySlug, projects } from "@/content";
import { shareImage, shareSize } from "@/tuiles/og";

export const size = shareSize;
export const contentType = "image/png";
export const alt = "The project’s name, what it is, and its roof";
export const generateStaticParams = () =>
  projects.map((p) => ({ slug: p.slug }));

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return shareImage({
    seed: project.name,
    shape: project.roof.shape,
    glazes: project.roof.glazes,
    title: project.name,
    pitch: pick(project.share, "en"),
    subtitle: `${pick(project.role, "en")}, ${pick(project.years, "en")}`,
  });
}
