"use client";

import ReactFullpage from "@fullpage/react-fullpage";
import clsx from "clsx";
import { type MouseEvent, type ReactNode, useEffect } from "react";
import { type SectionKey, useAppContext } from "../context/state";
import { Header } from "./Header";
import { Intro } from "./Intro";
import { Modal } from "./Modal";
import { Socials } from "./Socials";

declare global {
  interface Window {
    fullpage_api?: {
      moveTo: (section: string | number, slide?: string | number) => void;
    };
  }
}

const ANCHORS: SectionKey[] = [
  "home",
  "skills",
  "projects",
  "contact",
  "footer",
];

export default function Layout({
  children,
  fontClassName = "",
}: {
  children: ReactNode;
  fontClassName?: string;
}) {
  const { app } = useAppContext();
  const { setTheme, toggleSection } = app;

  const themeClass = clsx(
    "theme",
    { "theme--dark": app.theme === "dark" },
    { "theme--light": app.theme === "light" },
  );

  const appClass = clsx("app", {
    "disable-scroll": app.disableScroll,
  });

  const handleMenu = (evt: MouseEvent<HTMLDivElement>) => {
    if (!app.menuOpened) return;
    const clickedInsideMenu =
      evt.target instanceof Element &&
      Boolean(evt.target.closest(".menu, .menu_toggle, .burger"));
    if (!clickedInsideMenu) {
      app.setMenuOpened(false);
    }
  };

  useEffect(() => {
    try {
      const storageTheme = localStorage.getItem("theme");
      if (storageTheme !== null) {
        const parsed: unknown = JSON.parse(storageTheme);
        if (parsed === "light" || parsed === "dark") {
          setTheme(parsed);
        }
      }
    } catch {
      // Ignore malformed stored theme
    }
  }, [setTheme]);

  return (
    <main className={themeClass}>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: light-dismiss wrapper for mobile navigation drawer */}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: keyboard dismissal handled separately */}
      <div className={clsx(fontClassName, appClass)} onClick={handleMenu}>
        {app.menuDisplay && (
          <>
            <Header />
            <Socials />
          </>
        )}
        <Intro />
        <Modal />
        <ReactFullpage
          licenseKey={process.env.NEXT_PUBLIC_FULLPAGE_LICENSE_KEY ?? ""}
          credits={{ enabled: false }}
          anchors={ANCHORS}
          lockAnchors={true}
          scrollOverflow={true}
          responsiveWidth={800}
          onLeave={(_origin, destination) => {
            const anchor = destination.anchor as SectionKey | undefined;
            if (anchor && ANCHORS.includes(anchor)) {
              toggleSection(anchor, true);
            }
          }}
          render={() => (
            <ReactFullpage.Wrapper>{children}</ReactFullpage.Wrapper>
          )}
        />
      </div>
    </main>
  );
}
