import {
  BinaryIcon,
  BookMarkedIcon,
  Code2Icon,
  FileCode2Icon,
  MapIcon,
  SearchIcon,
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
    title: "dsa",
    content:
      "your own concept notes, pattern recognition guides, dry runs, complexity notes, and topic maps.",
    footerContent: "notes",
    href: "/dsa",
    Icon: BinaryIcon,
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
    title: "roadmaps",
    content:
      "sequenced learning paths that connect topics, notes, projects, and problem sets into one route.",
    footerContent: "paths",
    href: "/roadmaps",
    Icon: MapIcon,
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
    title: "search",
    content:
      "global lookup for titles, summaries, tags, difficulty, content type, and problem platform filters.",
    footerContent: "lookup",
    href: "/search",
    Icon: SearchIcon,
  },
] as const;

export const Categories: FC = () => {
  return (
    <section className="flex w-full flex-col gap-10">
      <SectionHeading
        title="library map"
        description="choose the route by intent: learn a technology, study DSA, solve a problem, follow a roadmap, revise a command, or search everything."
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
