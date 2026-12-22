/**
 * Tuiles: the portfolio's design system.
 *
 *   import { Roof, Title, ButtonLink } from "@/tuiles";
 *
 * Docs: docs/tuiles/README.md. Living reference: /styleguide (dev only).
 */

export {
  Button,
  ButtonLink,
  type ButtonSize,
  type ButtonVariant,
  buttonClass,
} from "./components/Button";
export {
  type CareerBar,
  CareerDrawing,
  type CareerDrawingProps,
} from "./components/CareerDrawing";
export { type CareerEntry, CareerList } from "./components/CareerList";
export { ContactBand, type ContactBandProps } from "./components/ContactBand";
export { CopyButton, type CopyButtonProps } from "./components/CopyButton";
export { Cote } from "./components/Cote";
export { Facts } from "./components/Facts";
export { Fiche, type FicheItem } from "./components/Fiche";
export { Figure, type FigureProps } from "./components/Figure";
export {
  Band,
  Beside,
  Container,
  Section,
  type SectionProps,
  SkipLink,
  type Tone,
} from "./components/Layout";
export { LostRoof } from "./components/LostRoof";
export { Mark, type MarkProps } from "./components/Mark";
export { Note, type NoteProps, Pending } from "./components/Note";
export {
  PrivateContact,
  type PrivateContactProps,
} from "./components/PrivateContact";
export {
  ProjectEntry,
  type ProjectEntryProps,
} from "./components/ProjectEntry";
export { Rive } from "./components/Rive";
export { Roof, type RoofProps } from "./components/Roof";
export { SeedRoof } from "./components/SeedRoof";
export { PhoneShot, type ShotProps, WideShot } from "./components/Shot";
export { SiteFooter, type SiteFooterProps } from "./components/SiteFooter";
export {
  type NavItem,
  SiteHeader,
  type SiteHeaderProps,
} from "./components/SiteHeader";
export { Skyline, type SkylineHouse } from "./components/Skyline";
export { Tag, TagList } from "./components/Tag";
export { TextLink, type TextLinkProps } from "./components/TextLink";
export { ThemeToggle } from "./components/ThemeToggle";
export { Tile, TileList } from "./components/Tile";
export { Title, type TitleProps, type TitleSize } from "./components/Title";
export { Weighted } from "./components/Weighted";
export {
  entryScript,
  layAgain,
  withViewTransition,
} from "./motion";
export { type ShareImageOptions, shareImage, shareSize } from "./og";
export { AboutSection } from "./patterns/AboutSection";
export {
  CaseStudyBody,
  CaseStudyHeader,
  NextProject,
} from "./patterns/CaseStudy";
export { Cv } from "./patterns/Cv";
export { TuilesDocument } from "./patterns/Document";
export { Hero, type HeroProps } from "./patterns/Hero";
export { JourneySection } from "./patterns/JourneySection";
export { Legal } from "./patterns/Legal";
export { MethodSection } from "./patterns/MethodSection";
export { NotFound } from "./patterns/NotFound";
export { ProjectsSection } from "./patterns/ProjectsSection";
export { SiteChrome, type SiteChromeProps } from "./patterns/SiteChrome";
export {
  buildRoof,
  GLAZES,
  type Glaze,
  MOTIFS,
  type Motif,
  planRoof,
  ROOF_SHAPES,
  type RoofGlazes,
  type RoofPlan,
  type RoofShape,
} from "./roof/roof";
export { CaseStudyPage } from "./templates/CaseStudyPage";
export { CvPage } from "./templates/CvPage";
export { HomePage } from "./templates/HomePage";
export { LegalPage } from "./templates/LegalPage";
export { NotFoundPage } from "./templates/NotFoundPage";
export { THEME_STORAGE_KEY, themeBootScript } from "./theme";
export {
  palettes,
  type RoofVariant,
  roofVariants,
  tokens,
} from "./tokens/tokens";
