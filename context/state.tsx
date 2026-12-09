"use client";

import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { Language, ProjectItem } from "../data/data";

export type Theme = "light" | "dark";
export type SectionKey = "home" | "skills" | "projects" | "contact" | "footer";
export type ModalComponentKey = "" | "projectinfo";

export interface SectionState {
  home: boolean;
  skills: boolean;
  projects: boolean;
  contact: boolean;
  footer?: boolean;
}

export interface AppStateSlice {
  loadAnimation: boolean;
  setLoadAnimation: Dispatch<SetStateAction<boolean>>;
  introSection: boolean;
  setIntroSection: Dispatch<SetStateAction<boolean>>;
  introAnimation: boolean;
  setIntroAnimation: Dispatch<SetStateAction<boolean>>;
  theme: Theme;
  setTheme: Dispatch<SetStateAction<Theme>>;
  disableScroll: boolean;
  setDisableScroll: Dispatch<SetStateAction<boolean>>;
  menuOpened: boolean;
  setMenuOpened: Dispatch<SetStateAction<boolean>>;
  menuDisplay: boolean;
  setMenuDisplay: Dispatch<SetStateAction<boolean>>;
  modalOpened: boolean;
  modalComponent: ModalComponentKey;
  currentSection: SectionState;
  language: Language;
  setLanguage: Dispatch<SetStateAction<Language>>;
  toggleSection: (section: SectionKey, value: boolean) => void;
  toggleModal: (component: ModalComponentKey) => void;
}

export interface ProjectsStateSlice {
  project: ProjectItem | null;
  setProject: Dispatch<SetStateAction<ProjectItem | null>>;
}

export interface ContactStateSlice {
  cfIsSent: boolean;
  setCfIsSent: Dispatch<SetStateAction<boolean>>;
  cfIsLoading: boolean;
  setCfIsLoading: Dispatch<SetStateAction<boolean>>;
}

export interface SharedAppState {
  app: AppStateSlice;
  projects: ProjectsStateSlice;
  contact: ContactStateSlice;
}

const AppContext = createContext<SharedAppState | null>(null);

export function AppWrapper({ children }: { children: ReactNode }) {
  const [loadAnimation, setLoadAnimation] = useState(false);
  const [introSection, setIntroSection] = useState(true);
  const [introAnimation, setIntroAnimation] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");
  const [disableScroll, setDisableScroll] = useState(true);
  const [menuOpened, setMenuOpened] = useState(false);
  const [menuDisplay, setMenuDisplay] = useState(false);
  const [modalOpened, setModalOpened] = useState(false);
  const [modalComponent, setModalComponent] = useState<ModalComponentKey>("");
  const [currentSection, setCurrentSection] = useState<SectionState>({
    home: true,
    skills: false,
    projects: false,
    contact: false,
  });
  const [language, setLanguage] = useState<Language>("french");
  const [project, setProject] = useState<ProjectItem | null>(null);
  const [cfIsSent, setCfIsSent] = useState(false);
  const [cfIsLoading, setCfIsLoading] = useState(false);

  const toggleSection = useCallback((section: SectionKey, value: boolean) => {
    setCurrentSection({
      home: false,
      skills: false,
      projects: false,
      contact: false,
      [section]: value,
    });
  }, []);

  const toggleModal = useCallback((component: ModalComponentKey) => {
    setModalOpened((prev) => !prev);
    setModalComponent(component);
  }, []);

  const app = useMemo<AppStateSlice>(
    () => ({
      loadAnimation,
      setLoadAnimation,
      introSection,
      setIntroSection,
      introAnimation,
      setIntroAnimation,
      theme,
      setTheme,
      disableScroll,
      setDisableScroll,
      menuOpened,
      setMenuOpened,
      menuDisplay,
      setMenuDisplay,
      modalOpened,
      modalComponent,
      currentSection,
      language,
      setLanguage,
      toggleSection,
      toggleModal,
    }),
    [
      loadAnimation,
      introSection,
      introAnimation,
      theme,
      disableScroll,
      menuOpened,
      menuDisplay,
      modalOpened,
      modalComponent,
      currentSection,
      language,
      toggleSection,
      toggleModal,
    ],
  );

  const projects = useMemo<ProjectsStateSlice>(
    () => ({
      project,
      setProject,
    }),
    [project],
  );

  const contact = useMemo<ContactStateSlice>(
    () => ({
      cfIsSent,
      setCfIsSent,
      cfIsLoading,
      setCfIsLoading,
    }),
    [cfIsSent, cfIsLoading],
  );

  const sharedState = useMemo<SharedAppState>(
    () => ({
      app,
      projects,
      contact,
    }),
    [app, projects, contact],
  );

  return (
    <AppContext.Provider value={sharedState}>{children}</AppContext.Provider>
  );
}

export function useAppContext(): SharedAppState {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used within an AppWrapper");
  }
  return ctx;
}
