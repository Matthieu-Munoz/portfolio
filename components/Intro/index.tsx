"use client";

import clsx from "clsx";
import { useEffect, useRef } from "react";
import { useAppContext } from "../../context/state";
import { AnimatedLogo } from "../AnimatedLogo";
import styles from "./intro.module.scss";

export function Intro() {
  const { app } = useAppContext();
  const {
    setDisableScroll,
    setIntroAnimation,
    setIntroSection,
    setLoadAnimation,
    setMenuDisplay,
    setMenuOpened,
  } = app;
  const introStartedRef = useRef(false);

  const introClass = clsx(styles.intro, {
    [styles["intro--up"]]: app.introAnimation,
  });

  useEffect(() => {
    let resizeTimer: number | undefined;
    let upTimer: number | undefined;
    let endTimer: number | undefined;

    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        setMenuOpened(false);
      }, 500);
    };

    const startIntro = () => {
      if (introStartedRef.current) return;
      introStartedRef.current = true;
      setLoadAnimation(true);
      upTimer = window.setTimeout(() => {
        setIntroAnimation(true);
        endTimer = window.setTimeout(() => {
          setDisableScroll(false);
          setIntroSection(false);
          setMenuDisplay(true);
        }, 700);
      }, 3000);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        startIntro();
      }
    };

    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    if (!document.hidden) {
      startIntro();
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.clearTimeout(resizeTimer);
      window.clearTimeout(upTimer);
      window.clearTimeout(endTimer);
      introStartedRef.current = false;
    };
  }, [
    setDisableScroll,
    setIntroAnimation,
    setIntroSection,
    setLoadAnimation,
    setMenuDisplay,
    setMenuOpened,
  ]);

  if (!app.introSection) {
    return null;
  }

  return (
    <div className={introClass}>
      <div className={styles.intro__corners}>
        <span
          className={`${styles.intro__corners__corner} ${styles.intro__corners__corner__TL}`}
        />
        <span
          className={`${styles.intro__corners__corner} ${styles.intro__corners__corner__TR}`}
        />
        <span
          className={`${styles.intro__corners__corner} ${styles.intro__corners__corner__BR}`}
        />
        <span
          className={`${styles.intro__corners__corner} ${styles.intro__corners__corner__BL}`}
        />
      </div>
      {app.loadAnimation && <AnimatedLogo />}
    </div>
  );
}
