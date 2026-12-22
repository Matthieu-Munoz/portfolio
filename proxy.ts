import { type NextRequest, NextResponse } from "next/server";
import { pagePath, pages } from "./content/pages.ts";

const known = new Set(pages.map((page) => pagePath("en", page)));

/**
 * The English 404. Next has one global 404, which is French, and answers
 * `notFound()` with an empty document that JavaScript fills. So an unknown
 * /en/… URL gets the page built at /en/404, with the status.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // A share image sits under the page it stands for.
  const page = pathname.replace(/\/opengraph-image[^/]*$/, "");
  if (known.has(page)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/en/404", request.url), {
    status: 404,
  });
}

export const config = { matcher: "/en/:path+" };
