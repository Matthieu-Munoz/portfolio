"use client";

import { BsFillMoonStarsFill, BsFillSunFill } from "react-icons/bs";
import { type Theme, useAppContext } from "../../context/state";

export function ThemeToggle() {
  const { app } = useAppContext();

  const handleThemeSwitch = () => {
    const newTheme: Theme = app.theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", JSON.stringify(newTheme));
    app.setTheme(newTheme);
  };

  return (
    <button
      type="button"
      className="themetoggle"
      aria-label="Toggle theme"
      onClick={handleThemeSwitch}
    >
      {app.theme === "dark" ? (
        <BsFillMoonStarsFill className="themetoggle__switch" />
      ) : (
        <BsFillSunFill className="themetoggle__switch" />
      )}
    </button>
  );
}
