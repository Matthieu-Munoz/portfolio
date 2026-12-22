import type { Block } from "../../content/types";

type Of<T extends Block["type"]> = Extract<Block, { type: T }>;

/** A case study band: what stands together on one ground. */
export type CaseSection =
  | { kind: "wide"; tone: "forge"; image: Of<"image"> }
  | { kind: "figure"; tone: "figure"; figure: Of<"figure"> }
  | {
      kind: "list";
      tone: "stone";
      list: Of<"list"> | null;
      phones: Of<"image">[];
    }
  | {
      kind: "words";
      tone: "ground";
      block: Of<"text" | "decisions" | "private" | "pending" | "tools">;
      tools: Of<"tools"> | null;
    };

const isPhone = (b: Of<"image">) => b.height > b.width;

/**
 * Groups a case study's blocks into bands, in reading order: wide
 * screenshots on the forge, a list with the phone screenshots next to it on
 * stone, a figure on ochre, words on the ground. Tools close the words
 * before them, or stand alone.
 */
export function caseSections(blocks: readonly Block[]): CaseSection[] {
  const out: CaseSection[] = [];
  for (const block of blocks) {
    const last = out.at(-1);
    switch (block.type) {
      case "image":
        if (!isPhone(block))
          out.push({ kind: "wide", tone: "forge", image: block });
        else if (last?.kind === "list") last.phones.push(block);
        else
          out.push({
            kind: "list",
            tone: "stone",
            list: null,
            phones: [block],
          });
        break;
      case "list":
        if (last?.kind === "list" && !last.list) last.list = block;
        else out.push({ kind: "list", tone: "stone", list: block, phones: [] });
        break;
      case "figure":
        out.push({ kind: "figure", tone: "figure", figure: block });
        break;
      case "tools":
        if (last?.kind === "words" && last.block.type === "text" && !last.tools)
          last.tools = block;
        else out.push({ kind: "words", tone: "ground", block, tools: null });
        break;
      default:
        out.push({ kind: "words", tone: "ground", block, tools: null });
    }
  }
  return out;
}
