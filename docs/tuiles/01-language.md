# 01. The language

## Where it comes from

Burgundy roofs: the Hospices de Beaune, Saint-Bénigne in Dijon, the château de La Rochepot. Small glazed tiles in ochre, green, wine and brown-black, laid in lozenges, chevrons and zigzags. Matthieu lives and works in Dijon, and before code he drew parts in a design office. A roof is a pattern made of many small, identical, carefully laid parts. That is also a fair description of software.

The system takes three things from those roofs, and one from the design office:

- **The tile**: a diamond on a lattice, each row offset by half a tile, with a thin gap of ground between tiles.
- **The glazes**: four colours, at fixed roles.
- **The motif**: a figure drawn by the glazes across the roof, from a short rule.
- **The dimension line** (cote): a measure written the way it is on a technical drawing.

## Principles

**Big letters, small roof.** The title is the loud element: black letters as large as the page allows, standing on a thick line. The roof stands beside it on the same line, small, like a house at the end of a street. It is an accent, never a banner across the page.

**The tile is a character.** One tile leaves the roof and does things: it is the dot of the title's i, the bullet of a list, the mark in front of a name, the missing piece of the 404. Everywhere it appears it is the same shape at the same angle.

**Generated, not decorated.** Every project gets the motif of its roof from its name, through a short deterministic rule, and keeps one outline (gable, tower, hipped…) and three glazes, the closest to its own colours. Same name, same roof: on the skyline, on the case study, in the share image.

**Colour fills a whole band, or nothing.** A glaze can take the full width of the page: green for the method, ochre for a key figure, wine for contact, brown-black for screenshots and the footer. It ends in a row of tile tips (rive). No tinted cards, no coloured boxes inside a section.

**Type does the hierarchy.** One family, Rubik, from 400 to 900. A sentence may mix 400 and 900 (`Weighted`): weight only, never a second colour. No all-caps labels, no eyebrows over headings, no monospace for small data.

**Drawn, not tabled.** Numbers and dates are measured like parts: a career to scale, a figure with its cote. No framed tables of facts.

**Plain words, a friendly voice.** First person, natural and almost spoken, what was done and how. No superlatives, no « passionné », no « solutions innovantes ». See [08-content.md](08-content.md).

**Facts or nothing.** A placeholder that says « à compléter » is better than a plausible invention. The system makes placeholders visible on purpose.

## What Tuiles refuses

| Refused                                                         | Instead                                                                                                            |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Cream background with a serif display and a terracotta accent   | White (or deep green at night), Rubik, glazes                                                                      |
| Cards with rounded corners, a border and a soft shadow          | A thick line on top, a tile and a name                                                                             |
| A full-width roof as a hero                                     | A small roof on the title's line. Full width is for « Projet suivant » only, where the roof is an arrow            |
| A coloured plate behind the title                               | The title alone, on its line                                                                                       |
| Eyebrow labels in tracked capitals above every heading          | The heading alone                                                                                                  |
| Numbered markers (01, 02, 03) on content that is not a sequence | A tile. Numbers only for real sequences                                                                            |
| Meta strings joined with middle dots                            | Commas: « Lead développeur, depuis 2025 »                                                                          |
| An arrow appended to every link and button                      | The words say where the link goes. One arrow exists, on « Projet suivant »                                         |
| A big stat row with gradient accents in the hero                | One verifiable figure per case study, on its own band                                                              |
| Fade-and-slide on every section                                 | Roof gestures: a roof laid, a roof that travels, a tile set; text never moves (see [03](03-theming-and-motion.md)) |
| Hover effects on every surface                                  | Links get an ochre glaze, a roof lifts, a tile turns                                                               |

## Vocabulary

French names for the parts, used in code comments and docs; component names are English.

| Term           | Meaning                                         | Component       |
| -------------- | ----------------------------------------------- | --------------- |
| Toit           | A roof generated from a seed                    | `Roof`          |
| Tuile          | One diamond                                     | `Tile`          |
| Glaçure        | One of the four tile colours                    | `--glaze-*`     |
| Titre          | The h1 on its line, its tile, its small roof    | `Title`         |
| Ligne de toits | Every project as a house on one line            | `Skyline`       |
| Rive           | The row of tile tips under a coloured band      | `Rive`          |
| Cote           | A dimension line: a duration, a source, a scale | `Cote`          |
| Chiffre        | The one key figure of a case study              | `Figure`        |
| Fiche          | The facts of a project                          | `Fiche`         |
| Forge          | The brown-black band, after the ironwork years  | `--color-forge` |
| Pierre         | The stone band colour                           | `--color-stone` |
| Pose           | The lay: covering something with tiles          | `lay`           |
| Chaux, Nuit    | The day theme (limewash), the night theme       | `light`, `dark` |
| Marque         | The four-tile logo                              | `Mark`          |
