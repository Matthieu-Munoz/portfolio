"use client";

import Slider, { type Settings } from "react-slick";
import type { ProjectsData } from "../../data/data";
import { SectionTitle } from "../SectionTitle";
import { Card } from "./Card";

const SLIDER_SETTINGS: Settings = {
  dots: true,
  infinite: true,
  accessibility: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  lazyLoad: "ondemand",
  fade: true,
  cssEase: "linear",
  arrows: true,
  responsive: [
    {
      breakpoint: 800,
      settings: {
        arrows: false,
      },
    },
  ],
};

export function Projects({ data }: { data: ProjectsData }) {
  return (
    <div className="projects">
      <SectionTitle title={data.sectionTitle} />
      <div className="projects__carousel">
        <Slider {...SLIDER_SETTINGS}>
          {data.list.map((project) => (
            <Card key={project.title} project={project} data={data} />
          ))}
        </Slider>
      </div>
    </div>
  );
}
