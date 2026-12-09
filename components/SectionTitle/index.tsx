export function SectionTitle({
  title,
  type = "h2",
}: {
  title: string;
  type?: "h1" | "h2";
}) {
  if (type === "h1") {
    return <h1 className="section_title">{title}</h1>;
  }
  return <h2 className="section_title">{title}</h2>;
}
