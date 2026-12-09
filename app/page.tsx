"use client";

import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";
import { HomeIntro } from "../components/HomeIntro";
import { Projects } from "../components/Projects";
import { Skills } from "../components/Skills";
import { useAppContext } from "../context/state";
import { data } from "../data/data";

export default function HomePage() {
  const { app } = useAppContext();
  const displayedData = data[0][app.language];
  const { ref: contactRef, inView: contactInView } = useInView({
    triggerOnce: true,
  });
  const { ref: projectRef, inView: projectInView } = useInView({
    triggerOnce: true,
  });

  useEffect(() => {
    document.documentElement.lang = app.language === "french" ? "fr" : "en";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", displayedData.seo.desc);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute("content", displayedData.seo.descShort);
    }
    const twitterDesc = document.querySelector(
      'meta[name="twitter:description"]',
    );
    if (twitterDesc) {
      twitterDesc.setAttribute("content", displayedData.seo.descShort);
    }
  }, [app.language, displayedData.seo.desc, displayedData.seo.descShort]);

  return (
    <>
      <section className="section section--home fp-auto-height-responsive">
        <HomeIntro data={displayedData.home} />
      </section>
      <section className="section section--skills fp-auto-height-responsive">
        <Skills data={displayedData.skills} />
      </section>
      <section
        className="section section--projects fp-auto-height-responsive"
        ref={projectRef}
      >
        {projectInView && <Projects data={displayedData.projects} />}
      </section>
      <section
        className="section section--contact fp-auto-height-responsive"
        ref={contactRef}
      >
        {contactInView && <Contact data={displayedData.contact} />}
      </section>
      <section className="section fp-auto-height footer">
        <Footer data={displayedData.footer} />
      </section>
    </>
  );
}
