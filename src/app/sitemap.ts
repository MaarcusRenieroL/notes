import { type MetadataRoute } from "next";
import { collections, getPublishedNotes } from "~/libs/content";

const baseUrl = "https://notes.maarcus.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/technologies",
    "/frameworks",
    "/dsa",
    "/problems",
    "/cheatsheets",
    "/roadmaps",
    "/search",
  ];

  const collectionRoutes = collections.map((collection) => collection.href);
  const noteRoutes = getPublishedNotes().map((note) => note.href);

  return [...staticRoutes, ...collectionRoutes, ...noteRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-07-06"),
  }));
}
