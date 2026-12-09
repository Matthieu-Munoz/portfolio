import type { FooterData } from "../../data/data";

export function Footer({ data }: { data: FooterData }) {
  return (
    <>
      {data.text}
      <a
        href="https://github.com/Matthieu-Munoz/portfolio"
        target="_blank"
        rel="noopener noreferrer"
      >
        {data.link}
      </a>
      .
    </>
  );
}
