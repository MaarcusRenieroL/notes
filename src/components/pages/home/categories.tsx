import {
  BinaryIcon,
  BookMarkedIcon,
  Code2Icon,
  FileCode2Icon,
  MapIcon,
  Rows3Icon,
} from "lucide-react";
import { FC } from "react";
import { CategoryCard } from "~/components/misc/category-card";
import { SectionHeading } from "~/components/misc/section-heading";

const categories = [
  {
    title: "technologies",
    content:
      "runtime notes for frontend, backend, databases, deployment, tooling, and the practical decisions that come up twice.",
    footerContent: "core index",
    href: "/technologies",
    Icon: Code2Icon,
  },
  {
    title: "frameworks",
    content:
      "opinionated notes on framework APIs, routing, state, rendering, patterns, and production gotchas.",
    footerContent: "deep dives",
    href: "/frameworks",
    Icon: Rows3Icon,
  },
  {
    title: "problems",
    content:
      "leetcode and codechef explanations with brute force, optimized approaches, complexity, and edge-case notes.",
    footerContent: "solutions",
    href: "/problems",
    Icon: FileCode2Icon,
  },
  {
    title: "dsa",
    content:
      "topic maps, pattern recognition, dry runs, data structure tradeoffs, and revision-friendly examples.",
    footerContent: "practice",
    href: "/dsa",
    Icon: BinaryIcon,
  },
  {
    title: "cheatsheets",
    content:
      "fast command, syntax, config, and API references for workflows that should not need another search.",
    footerContent: "quick refs",
    href: "/cheatsheets",
    Icon: BookMarkedIcon,
  },
  {
    title: "roadmaps",
    content:
      "sequenced learning paths that connect topics, notes, projects, and problem sets into one route.",
    footerContent: "paths",
    href: "/roadmaps",
    Icon: MapIcon,
  },
] as const;

export const Categories: FC = () => {
  return (
    <section className="flex w-full flex-col gap-10">
      <SectionHeading
        title="library map"
        description="choose the route by intent: understand a concept, revise a command, follow a roadmap, or read through a solved problem."
        index="01"
        eyebrow="browse"
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {categories.map((category) => (
          <CategoryCard key={category.href} {...category} />
        ))}
      </div>
    </section>
  );
};
