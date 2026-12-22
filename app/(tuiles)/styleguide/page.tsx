import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { coverOf, pick, site, sortedProjects, timeline } from "@/content";
import { Button, ButtonLink } from "@/tuiles/components/Button";
import { CareerDrawing } from "@/tuiles/components/CareerDrawing";
import { CareerList } from "@/tuiles/components/CareerList";
import { ContactBand } from "@/tuiles/components/ContactBand";
import { CopyButton } from "@/tuiles/components/CopyButton";
import { Cote } from "@/tuiles/components/Cote";
import { Facts } from "@/tuiles/components/Facts";
import { Fiche } from "@/tuiles/components/Fiche";
import { Figure } from "@/tuiles/components/Figure";
import { Band, Beside, Container, SkipLink } from "@/tuiles/components/Layout";
import { Mark } from "@/tuiles/components/Mark";
import { Note, Pending } from "@/tuiles/components/Note";
import { PrivateContact } from "@/tuiles/components/PrivateContact";
import { ProjectEntry } from "@/tuiles/components/ProjectEntry";
import { Roof } from "@/tuiles/components/Roof";
import { SeedRoof } from "@/tuiles/components/SeedRoof";
import { Skyline } from "@/tuiles/components/Skyline";
import { Tag, TagList } from "@/tuiles/components/Tag";
import { TextLink } from "@/tuiles/components/TextLink";
import { ThemeToggle } from "@/tuiles/components/ThemeToggle";
import { Tile, TileList } from "@/tuiles/components/Tile";
import { Title } from "@/tuiles/components/Title";
import { Weighted } from "@/tuiles/components/Weighted";
import { GLAZES, planRoof, ROOF_SHAPES } from "@/tuiles/roof/roof";
import { scramble } from "@/tuiles/scramble";
import {
  BANNED,
  checkPairs,
  contrast,
  resolve,
} from "@/tuiles/tokens/contrast";
import {
  palettes,
  type RoofVariant,
  roofVariants,
} from "@/tuiles/tokens/tokens";
import source from "@/tuiles/tokens/tokens.json";
import { LayReplay } from "./LayReplay";
import styles from "./styleguide.module.css";

export const metadata: Metadata = { title: "Styleguide" };

const SECTIONS = [
  ["couleurs", "Couleurs"],
  ["contraste", "Contraste"],
  ["typographie", "Typographie"],
  ["espace", "Espace"],
  ["toits", "Toits"],
  ["pose", "Pose"],
  ["composants", "Composants"],
  ["pages", "Pages"],
] as const;

type Described = { $value: string; $description?: string };
const colorDocs = source.color as unknown as Record<string, Described>;
const glazeDocs = source.glaze as unknown as Record<string, Described>;

function Sample({
  title,
  note,
  code,
  children,
}: {
  title: string;
  note?: ReactNode;
  code?: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.sample}>
      <h3 className={styles.sampleTitle}>{title}</h3>
      {note ? <p className={styles.sampleNote}>{note}</p> : null}
      <div className={styles.stage}>{children}</div>
      {code ? (
        <pre className={styles.code}>
          <code>{code}</code>
        </pre>
      ) : null}
    </div>
  );
}

function Swatch({
  name,
  doc,
  group,
}: {
  name: string;
  doc: Described;
  group: "color" | "glaze";
}) {
  const day = (palettes.chaux[group] as Record<string, string>)[name];
  const night = (palettes.nuit[group] as Record<string, string>)[name];
  return (
    <li className={styles.swatch}>
      <div className={styles.chips} aria-hidden="true">
        <span className={styles.chip} style={{ background: day }} />
        <span className={styles.chip} style={{ background: night }} />
      </div>
      <p className={styles.swatchName}>
        <code>{`--${group}-${name}`}</code>
      </p>
      <p className={styles.swatchValues}>
        Chaux {day}, Nuit {night}
      </p>
      {doc.$description ? (
        <p className={styles.swatchDoc}>{doc.$description}</p>
      ) : null}
    </li>
  );
}

const TYPE: {
  role: string;
  token: string;
  sample: string;
  style: CSSProperties;
}[] = [
  {
    role: "Titre de page",
    token: "--font-size-title-*, 900, interligne 0.82",
    sample: "Pocket",
    style: {
      fontSize: "var(--font-size-title-compact)",
      fontWeight: 900,
      lineHeight: 0.92,
      letterSpacing: "var(--font-tracking-title)",
    },
  },
  {
    role: "Section (h2)",
    token: "--font-size-section, 900",
    sample: "Projets",
    style: {
      fontSize: "var(--font-size-section)",
      fontWeight: 900,
      lineHeight: 1,
      letterSpacing: "var(--font-tracking-section)",
    },
  },
  {
    role: "Titre d’étude de cas (h2)",
    token: "--font-size-heading, 900 et 400",
    sample: "Web et Android",
    style: {
      fontSize: "var(--font-size-heading)",
      fontWeight: 900,
      lineHeight: 1,
      letterSpacing: "var(--font-tracking-heading)",
    },
  },
  {
    role: "Nom de projet (h3)",
    token: "--font-size-subtitle, 900",
    sample: "Le Dé Masqué",
    style: {
      fontSize: "var(--font-size-subtitle)",
      fontWeight: 900,
      letterSpacing: "var(--font-tracking-name)",
    },
  },
  {
    role: "Entrée, fait",
    token: "--font-size-entry, 900",
    sample: "Lead développeur",
    style: { fontSize: "var(--font-size-entry)", fontWeight: 900 },
  },
  {
    role: "Chapô",
    token: "--font-size-lead, 400",
    sample: "Lead développeur chez ALP Distribution, à Dijon.",
    style: { fontSize: "var(--font-size-lead)", lineHeight: 1.38 },
  },
  {
    role: "Texte",
    token: "--font-size-body, 400, 68 caractères au plus",
    sample:
      "Chaque application part d’un besoin du service client, de la logistique ou de la boutique. Je prends le temps de comprendre le sujet avant de construire.",
    style: {
      fontSize: "var(--font-size-body)",
      lineHeight: 1.6,
      maxInlineSize: "68ch",
    },
  },
  {
    role: "Courant",
    token: "--font-size-copy, boutons, listes, navigation",
    sample: "Voir les projets",
    style: { fontSize: "var(--font-size-copy)", fontWeight: 700 },
  },
  {
    role: "Méta",
    token: "--font-size-meta, --color-ink-soft",
    sample: "Lead développeur, depuis 2025",
    style: {
      fontSize: "var(--font-size-meta)",
      color: "var(--color-ink-soft)",
    },
  },
];

/** Steps shown in the film strip, in ninths of the lay. */
const LAY_FRAMES = [1, 2, 3, 5, 7, 9] as const;

const SPACE = ["1", "2", "3", "4", "5", "6", "7", "8", "9"] as const;

const sampleShot = (slug: string) => {
  const c = coverOf(slug);
  return (
    c && {
      src: c.src,
      width: c.width,
      height: c.height,
      alt: pick(c.alt, "fr"),
    }
  );
};

export default function StyleguidePage() {
  const projects = sortedProjects();
  return (
    <>
      <SkipLink>Aller au contenu</SkipLink>
      <header className={styles.top}>
        <Container>
          <Title size="case" roof={{ seed: "Tuiles", shape: "hipped" }}>
            Tuiles
          </Title>
          <div className={styles.intro}>
            <p>
              Des toits de tuiles vernissées bourguignonnes, tirés du nom de
              chaque projet et posés sur une ligne à côté d’un grand titre noir.
              Des bandes de couleur qui finissent en pointes de tuiles, des
              cotes de dessin technique. Une seule famille, Rubik. Ni angle
              arrondi, ni ombre.
            </p>
            <p className={styles.muted}>
              Tout ce qui est sur cette page est le vrai code de{" "}
              <code>tuiles/</code>. La documentation est dans{" "}
              <code>docs/tuiles/</code>, les jetons dans{" "}
              <code>tuiles/tokens/tokens.json</code>.
            </p>
            <ThemeToggle
              toDark="Voir en thème Nuit"
              toLight="Voir en thème Chaux"
              look="button"
            />
          </div>
          <nav aria-label="Sections du styleguide" className={styles.toc}>
            <ul role="list">
              {SECTIONS.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </header>

      <main id="contenu" tabIndex={-1}>
        {/* ---------- Couleurs ---------- */}
        <section
          id="couleurs"
          className={styles.section}
          aria-labelledby="couleurs-t"
        >
          <Container>
            <h2 id="couleurs-t">Couleurs</h2>
            <p className={styles.lede}>
              Chaque jeton a une valeur Chaux (jour) et une valeur Nuit, réunies
              par <code>light-dark()</code>. Le composant ne choisit jamais un
              thème : il lit le jeton. Pastille de gauche, Chaux ; de droite,
              Nuit.
            </p>
            <h3 className={styles.sub}>Glaçures</h3>
            <ul role="list" className={styles.swatches}>
              {Object.entries(glazeDocs)
                .filter(([k]) => !k.startsWith("$"))
                .map(([name, doc]) => (
                  <Swatch key={name} name={name} doc={doc} group="glaze" />
                ))}
            </ul>
            <h3 className={styles.sub}>Rôles</h3>
            <ul role="list" className={styles.swatches}>
              {Object.entries(colorDocs)
                .filter(([k]) => !k.startsWith("$"))
                .map(([name, doc]) => (
                  <Swatch key={name} name={name} doc={doc} group="color" />
                ))}
            </ul>
          </Container>
        </section>

        {/* ---------- Contraste ---------- */}
        <section
          id="contraste"
          className={styles.section}
          aria-labelledby="contraste-t"
        >
          <Container>
            <h2 id="contraste-t">Contraste</h2>
            <p className={styles.lede}>
              Les seules associations texte sur fond autorisées, calculées
              depuis les jetons et vérifiées par{" "}
              <code>tuiles/tokens/contrast.test.ts</code>. Une association
              absente de cette liste n’est pas autorisée.
            </p>
            <section
              className={styles.tableWrap}
              aria-label="Tableau des contrastes"
              // biome-ignore lint/a11y/noNoninteractiveTabindex: it scrolls sideways on narrow screens, so the keyboard needs to reach it
              tabIndex={0}
            >
              <table className={styles.table}>
                <caption className="visually-hidden">
                  Rapports de contraste WCAG par thème
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Usage</th>
                    <th scope="col">Texte sur fond</th>
                    <th scope="col">Minimum</th>
                    <th scope="col">Chaux</th>
                    <th scope="col">Nuit</th>
                  </tr>
                </thead>
                <tbody>
                  {checkPairs("chaux").map((p, i) => {
                    const n = checkPairs("nuit")[i];
                    return (
                      <tr key={`${p.use}-${p.fg}`}>
                        <th scope="row">{p.use}</th>
                        <td>
                          <code>{p.fg.replace("color.", "")}</code> sur{" "}
                          <code>{p.bg.replace("color.", "")}</code>
                        </td>
                        <td>{p.min}:1</td>
                        <td>
                          <span
                            className={styles.ratio}
                            style={{
                              color: resolve("chaux", p.fg),
                              background: resolve("chaux", p.bg),
                            }}
                          >
                            {p.ratio.toFixed(1)}:1
                          </span>
                        </td>
                        <td>
                          <span
                            className={styles.ratio}
                            style={{
                              color: resolve("nuit", n.fg),
                              background: resolve("nuit", n.bg),
                            }}
                          >
                            {n.ratio.toFixed(1)}:1
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>
            <Note title="Interdit" tone="private">
              {BANNED.map((b) => (
                <p key={b.why}>
                  Blanc sur ocre :{" "}
                  {contrast(b.fg, resolve("chaux", b.bg)).toFixed(1)}:1. Sur
                  l’ocre, toujours du noir.
                </p>
              ))}
            </Note>
          </Container>
        </section>

        {/* ---------- Typographie ---------- */}
        <section
          id="typographie"
          className={styles.section}
          aria-labelledby="typo-t"
        >
          <Container>
            <h2 id="typo-t">Typographie</h2>
            <p className={styles.lede}>
              Rubik seule, de 400 à 900. Les grands titres suivent la largeur de
              l’écran. Pas de capitales d’affiche, pas de surtitres : la
              hiérarchie tient à la taille et à la graisse. Un titre peut mêler
              400 et 900, jamais deux couleurs.
            </p>
            <dl className={styles.typeList}>
              {TYPE.map((t) => (
                <div key={t.role} className={styles.typeRow}>
                  <dt>
                    <span className={styles.typeRole}>{t.role}</span>
                    <code className={styles.typeToken}>{t.token}</code>
                  </dt>
                  <dd style={t.style}>{t.sample}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        {/* ---------- Espace ---------- */}
        <section
          id="espace"
          className={styles.section}
          aria-labelledby="espace-t"
        >
          <Container>
            <h2 id="espace-t">Espace</h2>
            <p className={styles.lede}>
              Neuf pas, de 4 à 96 px. Les sections sont séparées par{" "}
              <code>--space-section</code> (64 à 112 px), les marges latérales
              suivent <code>--space-gutter</code> (16 à 40 px). Largeur de
              contenu : 1 280 px ; lecture : 68 caractères.
            </p>
            <ul role="list" className={styles.spaces}>
              {SPACE.map((s) => (
                <li key={s}>
                  <code>--space-{s}</code>
                  <span
                    className={styles.spaceBar}
                    style={{ inlineSize: `var(--space-${s})` }}
                  />
                  <span className={styles.muted}>{source.space[s].$value}</span>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* ---------- Toits ---------- */}
        <section
          id="toits"
          className={styles.section}
          aria-labelledby="toits-t"
        >
          <Container>
            <h2 id="toits-t">Toits</h2>
            <p className={styles.lede}>
              Un toit par projet, le même partout. Son nom donne le motif
              (chevrons, losanges, zigzags). Ses glaçures, une de fond et deux
              de motif, sont celles de Tuiles les plus proches des couleurs du
              projet (<code>project.roof.glazes</code>) ; sans choix, le nom les
              donne aussi. Rendu côté serveur en SVG, sans JavaScript.
            </p>
            <h3 className={styles.sub}>Un toit par projet</h3>
          </Container>
          <Container>
            <ul role="list" className={styles.houses}>
              {[
                {
                  name: site.seed as string,
                  roof: { shape: "steep" as const, glazes: undefined },
                },
                ...projects,
              ].map((p) => {
                const plan = planRoof(p.name, p.roof.glazes);
                return (
                  <li key={p.name} className={styles.roofItem}>
                    <div className={styles.house}>
                      <Roof
                        seed={p.name}
                        variant="house"
                        shape={p.roof.shape}
                        glazes={p.roof.glazes}
                      />
                    </div>
                    <p className={styles.roofCaption}>
                      <strong>{p.name}</strong>
                      <br />
                      <span className={styles.muted}>
                        {plan.motif}, fond {plan.base}, motif {plan.c1} et{" "}
                        {plan.c2}, période {plan.period}, cycle {plan.cycle}
                      </span>
                    </p>
                  </li>
                );
              })}
            </ul>
            <h3 className={styles.sub}>Silhouettes</h3>
            <p className={styles.lede}>
              Chaque projet garde la sienne partout (<code>project.roof</code>).{" "}
              <code>wide</code> est au pied de page, <code>arrow</code> sous «
              Projet suivant », <code>band</code> dans le menu du téléphone.
            </p>
            <ul role="list" className={styles.houses}>
              {ROOF_SHAPES.map((shape) => (
                <li key={shape} className={styles.roofItem}>
                  <div className={styles.house}>
                    <Roof seed="Tuiles" variant="house" shape={shape} />
                  </div>
                  <p className={styles.roofCaption}>
                    <code>shape=&quot;{shape}&quot;</code>
                  </p>
                </li>
              ))}
            </ul>
            <h3 className={styles.sub}>Variantes</h3>
            <p className={styles.lede}>
              La variante fixe la taille des tuiles et du dessin ; la boîte qui
              contient le toit fixe sa place. Le dessin la couvre toujours.
            </p>
            <section
              className={styles.tableWrap}
              aria-label="Tableau des variantes de toit"
              // biome-ignore lint/a11y/noNoninteractiveTabindex: it scrolls sideways on narrow screens, so the keyboard needs to reach it
              tabIndex={0}
            >
              <table className={styles.table}>
                <caption className="visually-hidden">Variantes de toit</caption>
                <thead>
                  <tr>
                    <th scope="col">Variante</th>
                    <th scope="col">Tuile</th>
                    <th scope="col">Dessin</th>
                  </tr>
                </thead>
                <tbody>
                  {(Object.keys(roofVariants) as RoofVariant[]).map((v) => (
                    <tr key={v}>
                      <th scope="row">
                        <code>{v}</code>
                      </th>
                      <td>{roofVariants[v].tile} px</td>
                      <td>
                        {roofVariants[v].width} × {roofVariants[v].height} px
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </Container>
          <Container>
            <h3 className={styles.sub}>Thème Nuit</h3>
            <p className={styles.lede}>
              Les glaçures s’éclaircissent, le brun noir devient chaux. Un seul
              SVG : les couleurs viennent des variables CSS.
            </p>
          </Container>
          <div className={styles.night} data-scheme="dark">
            {projects.slice(1, 3).map((p) => (
              <Roof
                key={p.slug}
                seed={p.name}
                glazes={p.roof.glazes}
                variant="sample"
              />
            ))}
          </div>
        </section>

        {/* ---------- Pose ---------- */}
        <section id="pose" className={styles.section} aria-labelledby="pose-t">
          <Container>
            <h2 id="pose-t">Pose</h2>
            <p className={styles.lede}>
              Le geste de Tuiles : on couvre de tuiles, de haut en bas, derrière
              un bord en pointes de losange, comme le dernier rang d’un vrai
              toit. Le bord glisse, il ne saute jamais. Sur un toit, c’est un
              cache couleur du fond qui descend et le découvre, aligné sur ses
              tuiles : une seule translation, que le navigateur anime hors du
              fil principal. Ni JavaScript, ni élément en plus.
            </p>
            <Sample
              title="Pas à pas"
              note="Le même toit, arrêté à six moments de sa pose. 640 ms en tout."
            >
              <ol role="list" className={styles.layFrames}>
                {LAY_FRAMES.map((k) => (
                  <li
                    key={k}
                    className={styles.layFrame}
                    style={{ "--k": k } as CSSProperties}
                  >
                    <div className={styles.house}>
                      <Roof
                        seed="Pocket"
                        variant="house"
                        shape="tower"
                        lay="now"
                      />
                    </div>
                    <span className={styles.muted}>
                      {Math.round(((k - 0.5) / 9) * 100)} %
                    </span>
                  </li>
                ))}
              </ol>
            </Sample>
            <Sample
              title="Un toit"
              note={
                <>
                  <code>lay</code> : à l’arrivée sur le site (le toit du haut de
                  page). <code>lay=&quot;now&quot;</code> : dès qu’il s’affiche,
                  par exemple à l’ouverture du menu.{" "}
                  <code>lay=&quot;group&quot;</code> : avec la ligne de toits
                  qui l’entoure, au défilement.
                </>
              }
              code={`<Roof seed="Pocket" shape="gable" variant="case" lay />\n<Roof seed="Matthieu Munoz" variant="menu" lay="now" />`}
            >
              <LayReplay label="Reposer" className={styles.layDemo}>
                <Roof seed="Pocket" variant="next" lay="now" />
              </LayReplay>
            </Sample>
            <Sample
              title="Un bloc"
              note={
                <>
                  N’importe quel bloc (une image, un chiffre, jamais du texte
                  courant) : <code>data-lay=&quot;entry&quot;</code> à
                  l’arrivée, <code>data-lay=&quot;scroll&quot;</code> au
                  défilement, <code>data-lay=&quot;now&quot;</code> dès qu’il
                  s’affiche. <code>layAgain(el)</code> le repose.
                </>
              }
              code={`<div data-lay="scroll">…</div>`}
            >
              <LayReplay label="Reposer" className={styles.layDemo}>
                <div data-lay="now">
                  <Band as="div" tone="figure" className={styles.block}>
                    Exemple : un bloc posé comme un toit.
                  </Band>
                </div>
              </LayReplay>
            </Sample>
            <Sample
              title="Entre les pages"
              note={
                <>
                  La nouvelle page apparaît en fondu sur l’ancienne, qui ne
                  bouge pas : ce que les deux pages partagent, l’en-tête en
                  premier, reste immobile. Le toit du projet voyage au-dessus.
                  Le changement de thème, lui, pose les nouvelles couleurs comme
                  un toit : essayez le bouton en haut de page.
                </>
              }
            >
              <p className={styles.row}>
                <TextLink href="/">Accueil</TextLink>
                <TextLink href="/cv">CV</TextLink>
              </p>
            </Sample>
          </Container>
        </section>

        {/* ---------- Composants ---------- */}
        <section
          id="composants"
          className={styles.section}
          aria-labelledby="composants-t"
        >
          <Container>
            <h2 id="composants-t">Composants</h2>
            <p className={styles.lede}>
              Importés depuis <code>@/tuiles</code>. Chacun est documenté dans{" "}
              <code>docs/tuiles/05-components.md</code> : props, états,
              accessibilité, à faire et à éviter.
            </p>

            <Sample
              title="Titre"
              note="Porte le h1, posé sur une ligne avec un petit toit. La tuile est le point du premier i ; sans i, elle ferme le titre. Au survol, elle se retourne."
              code={`<Title size="case" roof={{ seed: "Pocket", shape: "gable" }}>Pocket</Title>`}
            >
              <Title
                as="h2"
                size="compact"
                roof={{ seed: "Pocket", shape: "gable" }}
              >
                Pocket
              </Title>
              <Title as="h2" size="lost" tile="empty">
                Une tuile manque.
              </Title>
            </Sample>

            <Sample
              title="Deux graisses"
              note="Entre deux paires d’astérisques, le noir ; le reste en 400. Les marques sont dans content/, chaque langue choisit ses mots."
              code={`<Weighted>{"Comment **je travaille**"}</Weighted>`}
            >
              <p className={styles.big}>
                <Weighted>{pick(site.method.title, "fr")}</Weighted>
              </p>
            </Sample>

            <Sample
              title="Boutons"
              note="Primaire : une seule action principale par bloc. Secondaire : les autres, en ocre. Inverse : sur la bande contact. 56 px de haut, 44 en petit, 80 pour le projet suivant. Au clavier : couleur du survol et soulignement épais."
              code={`<ButtonLink href="/#projets">Voir les projets</ButtonLink>\n<ButtonLink href="/cv" variant="secondary">Lire le CV</ButtonLink>\n<Button disabled>Indisponible</Button>`}
            >
              <div className={styles.row}>
                <ButtonLink href="#composants">Voir les projets</ButtonLink>
                <ButtonLink href="#composants" variant="secondary">
                  Lire le CV
                </ButtonLink>
                <Button size="small">Petit</Button>
                <Button size="large">Grand</Button>
                <Button disabled>Indisponible</Button>
              </div>
              <div className={styles.rowContact} data-fill="">
                <Button variant="inverse">Copier l’adresse</Button>
              </div>
            </Sample>

            <Sample
              title="Liens"
              note="Vert le jour, ocre la nuit, soulignés de 2 px. Au survol, une glaçure ocre passe derrière le texte. tone=&quot;ink&quot; pour un lien seul sur sa ligne."
              code={`<TextLink href="https://www.icarsoft-france.fr">icarsoft-france.fr</TextLink>`}
            >
              <p>
                La boutique est en ligne sur{" "}
                <TextLink href="https://www.icarsoft-france.fr">
                  icarsoft-france.fr
                </TextLink>
                , et le code de Pocket sur{" "}
                <TextLink href="https://github.com/Matthieu-Munoz/Pocket">
                  GitHub
                </TextLink>
                .
              </p>
              <p>
                <TextLink href="#composants" tone="ink">
                  Lire le projet
                </TextLink>
              </p>
            </Sample>

            <Sample
              title="Étiquettes"
              note="Outils et technologies. Jamais cliquables. Dix au plus."
              code={`<TagList items={["Shopify Plus", "TypeScript"]} />`}
            >
              <TagList
                items={[
                  "Shopify Plus",
                  "TypeScript",
                  "React Router",
                  "PostgreSQL",
                ]}
              />
              <p>
                Seule : <Tag>Drizzle</Tag>
              </p>
            </Sample>

            <Sample
              title="Marque"
              note="Quatre tuiles, une par glaçure. Logo et favicon."
              code={`<Mark size={32} />`}
            >
              <div className={styles.row}>
                <Mark size={20} />
                <Mark size={32} />
                <Mark size={64} title="Tuiles" />
              </div>
            </Sample>

            <Sample
              title="Tuile et liste"
              note="Devant un nom, une entrée, une puce. Quatre glaçures, à tour de rôle dans une liste."
              code={`<Tile glaze="ocre" />\n<TileList items={["…"]} />`}
            >
              <div className={styles.row}>
                {GLAZES.map((g) => (
                  <Tile key={g} glaze={g} />
                ))}
              </div>
              <TileList
                items={[
                  "Chaque puce prend la glaçure suivante.",
                  "Le texte reste noir.",
                  "La tuile suit la première ligne.",
                ]}
              />
            </Sample>

            <Sample
              title="Cote"
              note="Une mesure, comme sur un dessin technique : une durée, une source, une échelle."
              code={`<Cote>4 ans</Cote>`}
            >
              <Cote>4 ans</Cote>
            </Sample>

            <Sample
              title="Ligne de toits"
              note="Tous les projets sur une ligne. Le toit se soulève au survol et mène à l’étude de cas. Sous 900 px, elle défile."
              code={`<Skyline label="Les projets" houses={[{ name, years, href, shape, width, height }]} />`}
            >
              <Skyline
                label="Les projets, exemple"
                houses={projects.map((p) => ({
                  name: p.name,
                  years: pick(p.years, "fr"),
                  href: `/projets/${p.slug}`,
                  ...p.roof,
                }))}
              />
            </Sample>

            <Sample
              title="Projet"
              note="Le même projet en carte. La capture vient de l’étude de cas, la tuile prend la glaçure de fond de son toit. Un clic n’importe où ouvre le projet."
              code={`<ProjectEntry name="Pocket" glaze="ocre" meta="Projet personnel, 2026" summary="…" tags={["…"]} href="/projets/pocket" shot={shot} visit={{ href: "…", label: "Voir le code" }} labels={labels} />`}
            >
              <div className={styles.covers}>
                {projects.slice(1, 3).map((p) => (
                  <ProjectEntry
                    key={p.slug}
                    name={p.name}
                    glaze={p.roof.glazes[0]}
                    meta={`${pick(p.role, "fr")}, ${pick(p.years, "fr")}`}
                    summary={pick(p.summary, "fr")}
                    tags={p.stack}
                    href={`/projets/${p.slug}`}
                    shot={sampleShot(p.slug)}
                    visit={{
                      href: p.visit.href,
                      label: pick(p.visit.label, "fr"),
                    }}
                    labels={{ read: "Lire le projet", tools: "Outils" }}
                  />
                ))}
              </div>
            </Sample>

            <Sample
              title="Titre et texte"
              note="Le titre à gauche, son texte à droite. L’un sous l’autre sur un écran étroit."
              code={`<Beside title="Web et Android"><p>…</p></Beside>`}
            >
              <Beside title="Pourquoi **des tuiles**">
                <p>
                  Les toits vernissés de Bourgogne se lisent de loin : quatre
                  couleurs, des losanges, et chaque toit reste différent.
                </p>
              </Beside>
            </Sample>

            <Sample
              title="Fiche"
              note="Les faits d’un projet. Un détail inconnu affiche « à compléter »."
              code={`<Fiche items={[{ term: "Rôle", detail: "Lead développeur" }]} />`}
            >
              <Fiche
                items={[
                  { term: "Rôle", detail: "Lead développeur" },
                  { term: "Période", detail: "Depuis avril 2025" },
                  {
                    term: "Statut",
                    detail: (
                      <Weighted>
                        **La réponse en noir** ; la suite en 400
                      </Weighted>
                    ),
                  },
                  { term: "Équipe", detail: <Pending /> },
                  {
                    term: "En ligne",
                    detail: (
                      <TextLink href="https://www.icarsoft-france.fr">
                        icarsoft-france.fr
                      </TextLink>
                    ),
                  },
                ]}
              />
            </Sample>

            <Sample
              title="Note et à compléter"
              note="Note privée : ce qui ne peut pas être montré. Pending : un fait à écrire, visible exprès, listé par pnpm content:check."
              code={`<Note title="Ce qui reste privé" tone="private">…</Note>\n<Pending>à confirmer</Pending>`}
            >
              <Note title="Ce qui reste privé" tone="private">
                <p>
                  Les règles tarifaires et les chiffres de vente ne sont pas
                  publics.
                </p>
              </Note>
              <Note title="Note">
                <p>Une remarque à côté du propos principal.</p>
              </Note>
              <p>
                L’équipe : <Pending />. Ce qui bloquait :{" "}
                <Pending>à confirmer</Pending>.
              </p>
            </Sample>

            <Sample
              title="Faits"
              note="Des faits courts, chacun sous sa ligne : « En bref »."
              code={`<Facts items={[{ term: "Basé à", detail: "Dijon" }]} />`}
            >
              <Facts
                items={site.about.items.slice(0, 3).map((i) => ({
                  term: pick(i.term, "fr"),
                  detail: pick(i.detail, "fr"),
                }))}
              />
            </Sample>

            <Sample
              title="Dessin du parcours"
              note="À l’échelle : un an, une longueur. Le dessin est décoratif pour les lecteurs d’écran ; la liste dit tout."
              code={`<CareerDrawing from={2012} to={2027} years={years} lanes={lanes} marker={marker} scale={scale} label="…" />`}
            >
              <CareerDrawing
                from={2020}
                to={2027}
                years={[2020, 2023, 2027]}
                label="Dessin d’exemple"
                marker={{ at: 2021, label: "Un repère" }}
                scale={{ label: "1 an", name: "Échelle : un an." }}
                lanes={[
                  {
                    label: "Métier",
                    bars: [
                      {
                        label: "Un poste terminé",
                        from: 2020,
                        to: 2024,
                        glaze: "noir",
                        measure: "4 ans",
                      },
                      {
                        label: "Un poste en cours",
                        from: 2024,
                        to: null,
                        glaze: "vert",
                      },
                    ],
                  },
                ]}
              />
            </Sample>

            <Sample
              title="Parcours en mots"
              note="Vert : web ; brun noir : atelier ; ocre : formation ; lie-de-vin : associations."
              code={`<CareerList items={[{ period, title, org, place, text, glaze: "vert" }]} />`}
            >
              <CareerList
                items={timeline.slice(0, 3).map((e) => ({
                  period: pick(e.period, "fr"),
                  title: pick(e.title, "fr"),
                  org: e.org,
                  place: e.place,
                  text: e.text ? pick(e.text, "fr") : undefined,
                  glaze: e.glaze,
                }))}
              />
            </Sample>

            <Sample
              title="Copier"
              note="Le message de confirmation est aussi la région live : même retour pour tout le monde."
              code={`<CopyButton value="…" copied="Adresse copiée." failed="Copie impossible.">Copier</CopyButton>`}
            >
              <div className={styles.rowContact} data-fill="">
                <CopyButton
                  value="exemple@exemple.fr"
                  copied="Adresse copiée."
                  failed="Copie impossible. Sélectionnez l’adresse à la main."
                >
                  Copier l’adresse
                </CopyButton>
              </div>
            </Sample>

            <Sample
              title="Coordonnées privées"
              note="L’adresse et le téléphone n’arrivent que brouillés. Au clic, le bouton laisse la place au texte, qui prend le focus."
              code={`<PrivateContact address={scramble("…")} phone={scramble("+33 …")}>Afficher l’adresse et le téléphone</PrivateContact>`}
            >
              <PrivateContact
                address={scramble("1 rue de l’Exemple, 21000 Dijon, France")}
                phone={scramble("+33 0 00 00 00 00")}
              >
                Afficher l’adresse et le téléphone
              </PrivateContact>
            </Sample>
          </Container>

          <Container>
            <h3 className={styles.sub}>Bandes et rives</h3>
            <p className={styles.lede}>
              Une glaçure peut remplir toute une bande. Elle finit alors en
              pointes de tuiles, la rive, au-dessus de ce qui suit.
            </p>
          </Container>
          {(
            [
              ["method", "Vert : la façon de travailler."],
              ["forge", "Brun noir : les grandes captures, le pied de page."],
              ["stone", "Pierre : En bref, les listes."],
            ] as const
          ).map(([tone, text]) => (
            <div key={tone} className={styles.bandSample}>
              <Band
                as="div"
                tone={tone}
                edge={tone === "stone" ? undefined : "ground"}
              >
                <Container>
                  <p className={styles.block}>{text}</p>
                </Container>
              </Band>
            </div>
          ))}

          <Container>
            <h3 className={styles.sub}>Chiffre</h3>
            <p className={styles.lede}>
              Un seul par étude de cas, vérifiable, avec sa source en toutes
              lettres. Le vrai signe moins (−), espace insécable avant %.
            </p>
          </Container>
          <Figure
            value={"5\u00A0s"}
            caption="maximum pour noter une dépense : c’est l’objectif que je me suis fixé. **Tout ce qui est plus lent est un bug.**"
            source="Source : la spécification de Pocket"
            edge="ground"
          />

          <Container>
            <h3 className={styles.sub}>Votre toit</h3>
            <p className={styles.lede}>
              Le seul toit dessiné dans le navigateur. Toujours sur la forge,
              toujours en Nuit.
            </p>
          </Container>
          <Band as="div" tone="forge">
            <Container className={styles.block}>
              <div data-scheme="dark">
                <SeedRoof
                  title={pick(site.footer.roofTitle, "fr")}
                  label={pick(site.footer.roofLabel, "fr")}
                  initial={pick(site.footer.roofSeed, "fr")}
                />
              </div>
            </Container>
          </Band>

          <Container>
            <h3 className={styles.sub}>Bande contact</h3>
          </Container>
          <ContactBand
            id="contact-exemple"
            title={pick(site.contact.title, "fr")}
            lead={pick(site.contact.lead, "fr")}
            email={site.email}
            labels={{
              copy: pick(site.contact.copy, "fr"),
              copied: pick(site.contact.copied, "fr"),
              failed: pick(site.contact.failed, "fr"),
              write: pick(site.contact.write, "fr"),
              emailPlaceholder: pick(site.contact.emailPlaceholder, "fr"),
            }}
          />
        </section>

        {/* ---------- Pages ---------- */}
        <section
          id="pages"
          className={styles.section}
          aria-labelledby="pages-t"
        >
          <Container>
            <h2 id="pages-t">Pages</h2>
            <p className={styles.lede}>
              Chaque page du site est un gabarit de{" "}
              <code>tuiles/templates</code> rempli par <code>content/</code>, en
              français et en anglais.
            </p>
            <ul className={styles.previews}>
              <li>
                <TextLink href="/">Accueil</TextLink> et{" "}
                <TextLink href="/en">en anglais</TextLink>
              </li>
              {projects.map((p) => (
                <li key={p.slug}>
                  Étude de cas{" "}
                  <TextLink href={`/projets/${p.slug}`}>{p.name}</TextLink>
                </li>
              ))}
              <li>
                <TextLink href="/cv">CV</TextLink> et{" "}
                <TextLink href="/en/cv">en anglais</TextLink>, à imprimer sur
                une page A4
              </li>
              <li>
                <TextLink href="/mentions-legales">Mentions légales</TextLink>{" "}
                et <TextLink href="/en/legal">en anglais</TextLink>
              </li>
              <li>
                <TextLink href="/introuvable">Page introuvable</TextLink> et{" "}
                <TextLink href="/en/introuvable">en anglais</TextLink>
              </li>
            </ul>
          </Container>
        </section>
      </main>

      <footer className={styles.foot}>
        <Roof seed="Tuiles" variant="menu" />
        <Container>
          <p className={styles.muted}>Tuiles, décembre 2026. Fait à Dijon.</p>
        </Container>
      </footer>
    </>
  );
}
