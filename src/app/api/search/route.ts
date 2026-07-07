import { NextResponse } from "next/server";

import { searchContent } from "~/server/content/queries";

// Public typeahead for the command palette. Returns a small set of published
// notes matching the query across title, summary, and body.
export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";

  if (!query) {
    return NextResponse.json({ results: [] });
  }

  const notes = await searchContent({ q: query });

  return NextResponse.json({
    results: notes.slice(0, 6).map((note) => ({
      title: note.title,
      href: note.href,
      type: note.type,
      group: note.group,
    })),
  });
}
