"use client";

import {
  AiFillGithub,
  AiFillLinkedin,
  AiFillMail,
  AiFillTwitterCircle,
} from "react-icons/ai";
import { useAppContext } from "../../context/state";

export function Socials() {
  const { app } = useAppContext();

  const handleClickContact = () => {
    app.toggleSection("contact", true);
    window.fullpage_api?.moveTo("contact");
  };

  return (
    <div className="socials">
      <button
        type="button"
        className="socials__link"
        title="lien vers la section contact"
        onClick={handleClickContact}
        aria-label="Contact"
        data-cooltipz-dir="bottom"
      >
        <AiFillMail className="socials__link--icon" />
      </button>
      <a
        href="https://github.com/Matthieu-Munoz"
        title="lien vers mon Github"
        target="_blank"
        rel="noopener noreferrer"
        className="socials__link"
        aria-label="Github"
        data-cooltipz-dir="bottom"
      >
        <AiFillGithub className="socials__link--icon" />
      </a>
      <a
        href="https://twitter.com/Matthieu_Mnz"
        title="lien vers mon Twitter"
        target="_blank"
        rel="noopener noreferrer"
        className="socials__link"
        aria-label="Twitter"
        data-cooltipz-dir="bottom"
      >
        <AiFillTwitterCircle className="socials__link--icon" />
      </a>
      <a
        href="https://www.linkedin.com/in/matthieu-munoz-798b33184/"
        title="lien vers mon Linkedin"
        target="_blank"
        rel="noopener noreferrer"
        className="socials__link"
        aria-label="Linkedin"
        data-cooltipz-dir="bottom"
      >
        <AiFillLinkedin className="socials__link--icon" />
      </a>
      <span className="socials__dash" />
    </div>
  );
}
