import { pick, projectBySlug, projects } from "@/content";
import { shareImage, shareSize } from "@/tuiles/og";

export const size = shareSize;
export const contentType = "image/png";
export const alt = "Le nom du projet, ce que c’est, et son toit";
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
    pitch: pick(project.share, "fr"),
    subtitle: `${pick(project.role, "fr")}, ${pick(project.years, "fr")}`,
  });
}
