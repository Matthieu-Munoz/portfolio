"use client";

import clsx from "clsx";
import Link from "next/link";
import { AiFillGithub, AiFillLinkedin, AiOutlineGlobal } from "react-icons/ai";
import { type SectionKey, useAppContext } from "../../context/state";
import { data } from "../../data/data";
import { ThemeToggle } from "../ThemeToggle";

export function Header() {
  const { app } = useAppContext();
  const menuCssClass = clsx("menu", { open: app.menuOpened });
  const homeCssClass = clsx("menu__links__link", {
    "menu__links__link--active": app.currentSection.home,
  });
  const skillsCssClass = clsx("menu__links__link", {
    "menu__links__link--active": app.currentSection.skills,
  });
  const projectCssClass = clsx("menu__links__link", {
    "menu__links__link--active": app.currentSection.projects,
  });
  const contactCssClass = clsx("menu__links__link", {
    "menu__links__link--active": app.currentSection.contact,
  });
  const burgerCssClass = clsx("burger burger-squeeze", {
    open: app.menuOpened,
  });

  const handleSectionSwitch = (section: SectionKey) => {
    app.toggleSection(section, true);
    app.setMenuOpened(false);
    window.fullpage_api?.moveTo(section);
  };

  const toggleLanguage = () => {
    app.setLanguage(app.language === "french" ? "english" : "french");
  };

  const displayedData = data[0][app.language].menu;

  return (
    <header className="header">
      <div className="menu_toggle">
        <button
          type="button"
          className={burgerCssClass}
          aria-label="Menu"
          aria-expanded={app.menuOpened}
          onClick={() => app.setMenuOpened(!app.menuOpened)}
        >
          <div className="burger-lines" />
        </button>
      </div>
      <div className={menuCssClass}>
        <Link href="/" rel="noopener noreferrer">
          <div className="menu__logo">Matthieu Munoz</div>
        </Link>
        <nav className="menu__links">
          <button
            type="button"
            className={homeCssClass}
            data-section="home"
            onClick={() => handleSectionSwitch("home")}
          >
            {displayedData.home}
          </button>
          <button
            type="button"
            className={skillsCssClass}
            data-section="skills"
            onClick={() => handleSectionSwitch("skills")}
          >
            {displayedData.skills}
          </button>
          <button
            type="button"
            className={projectCssClass}
            data-section="projects"
            onClick={() => handleSectionSwitch("projects")}
          >
            {displayedData.projects}
          </button>
          <button
            type="button"
            className={contactCssClass}
            data-section="contact"
            onClick={() => handleSectionSwitch("contact")}
          >
            {displayedData.contact}
          </button>
          <a
            href="https://docs.matthieu-mnz.fr/resume-mmunoz.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="menu__links__link"
          >
            <div className="menu__links__link" data-section="resume">
              {displayedData.resume}
            </div>
          </a>
          <div className="menu__socials">
            <a
              href="https://github.com/Matthieu-Munoz"
              title="lien vers mon Github"
              target="_blank"
              rel="noopener noreferrer"
              className="menu__socials__link"
              aria-label="Github"
              data-cooltipz-dir="bottom"
            >
              <AiFillGithub className="menu__socials__link--icon" />
            </a>
            <a
              href="https://www.linkedin.com/in/matthieu-munoz-798b33184/"
              title="lien vers mon Linkedin"
              target="_blank"
              rel="noopener noreferrer"
              className="menu__socials__link"
              aria-label="Linkedin"
              data-cooltipz-dir="bottom"
            >
              <AiFillLinkedin className="menu__socials__link--icon" />
            </a>
          </div>
        </nav>
        <div className="menu__toggles">
          <div className="menu__toggles__ctn">
            <ThemeToggle />
            <div className="menu__toggles__ctn__info">Theme</div>
          </div>
          <button
            type="button"
            className="menu__toggles__ctn"
            aria-label={displayedData.languageBtn}
            data-cooltipz-dir="top"
            onClick={toggleLanguage}
          >
            <AiOutlineGlobal className="menu__language_toggle" />
            <div className="menu__toggles__ctn__info">
              {displayedData.language}
            </div>
          </button>
        </div>
      </div>
      <div className="header__logo" />
    </header>
  );
}
