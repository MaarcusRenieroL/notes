export type ContentType =
  "technology" | "framework" | "dsa" | "problem" | "cheatsheet" | "roadmap";
export type Difficulty = "beginner" | "intermediate" | "advanced";

export type Note = {
  title: string;
  slug: string;
  summary: string;
  type: ContentType;
  group: string;
  groupSlug: string;
  difficulty: Difficulty;
  readTime: string;
  tags: string[];
  status: "draft" | "published" | "archived";
  updatedAt: string;
  href: string;
  sections: Array<{
    id: string;
    title: string;
    body: string;
  }>;
  code?: string;
  relatedSlugs: string[];
  problem?: {
    platform: string;
    pattern: string;
    timeComplexity: string;
    spaceComplexity: string;
  };
};

export type Collection = {
  title: string;
  slug: string;
  description: string;
  href: string;
  type: ContentType;
  tags: string[];
  noteSlugs: string[];
};

export const notes: Note[] = [
  {
    title: "Next.js rendering notes",
    slug: "nextjs-rendering-notes",
    summary:
      "Server components, caching, route boundaries, streaming, and the small rendering rules that keep pages predictable.",
    type: "framework",
    group: "Next.js",
    groupSlug: "nextjs",
    difficulty: "intermediate",
    readTime: "8 min",
    tags: ["nextjs", "react", "rendering", "cache"],
    status: "published",
    updatedAt: "2026-07-06",
    href: "/technologies/nextjs/nextjs-rendering-notes",
    relatedSlugs: ["react-state-boundaries", "route-handlers-checklist"],
    sections: [
      {
        id: "mental-model",
        title: "Mental model",
        body: "Start every page by deciding which data belongs on the server, which state belongs on the client, and which route boundary owns loading and error states.",
      },
      {
        id: "cache",
        title: "Caching checkpoints",
        body: "Write down the expected cache behavior beside every fetch. If the value depends on a user, a cookie, or admin state, make that dependency explicit.",
      },
      {
        id: "handoff",
        title: "Core handoff",
        body: "TODO(core): replace the static note lookup with a content_items query filtered by group slug, content slug, and published status.",
      },
    ],
    code: "export async function getNote(slug: string) {\n  // TODO(core): query content_items by slug and status.\n  return notes.find((note) => note.slug === slug);\n}",
  },
  {
    title: "React state boundaries",
    slug: "react-state-boundaries",
    summary:
      "A practical guide for choosing local state, URL state, server state, and form state without creating hidden coupling.",
    type: "technology",
    group: "React",
    groupSlug: "react",
    difficulty: "intermediate",
    readTime: "6 min",
    tags: ["react", "state", "forms"],
    status: "published",
    updatedAt: "2026-07-05",
    href: "/technologies/react/react-state-boundaries",
    relatedSlugs: ["nextjs-rendering-notes", "route-handlers-checklist"],
    sections: [
      {
        id: "ownership",
        title: "Ownership",
        body: "State should live with the smallest owner that can still answer every UI question without prop drilling becoming the design.",
      },
      {
        id: "url-state",
        title: "URL state",
        body: "Filters, pagination, and shareable search belong in the URL. Draft editor values and open dialogs usually do not.",
      },
      {
        id: "handoff",
        title: "Core handoff",
        body: "TODO(core): add saved filters and query-param parsing once the public search endpoint exists.",
      },
    ],
  },
  {
    title: "Route handlers checklist",
    slug: "route-handlers-checklist",
    summary:
      "Validation, status codes, auth checks, payload shapes, and error responses for predictable Next.js API routes.",
    type: "technology",
    group: "Next.js",
    groupSlug: "nextjs",
    difficulty: "beginner",
    readTime: "5 min",
    tags: ["nextjs", "api", "validation"],
    status: "published",
    updatedAt: "2026-07-04",
    href: "/technologies/nextjs/route-handlers-checklist",
    relatedSlugs: ["nextjs-rendering-notes"],
    sections: [
      {
        id: "shape",
        title: "Response shape",
        body: "Every route should have one success shape and one error shape. Avoid returning raw thrown errors from application code.",
      },
      {
        id: "auth",
        title: "Auth boundary",
        body: "TODO(core): centralize admin route protection so UI pages and API mutations cannot drift apart.",
      },
    ],
  },
  {
    title: "Two pointer patterns",
    slug: "two-pointer-patterns",
    summary:
      "When to use same-direction, opposite-direction, sliding-window, and partition-style pointer movement.",
    type: "dsa",
    group: "Arrays",
    groupSlug: "arrays",
    difficulty: "beginner",
    readTime: "7 min",
    tags: ["arrays", "two-pointers", "patterns"],
    status: "published",
    updatedAt: "2026-07-03",
    href: "/dsa/arrays/two-pointer-patterns",
    relatedSlugs: ["valid-palindrome"],
    sections: [
      {
        id: "signal",
        title: "Pattern signal",
        body: "Use two pointers when the answer depends on a shrinking search space, ordered input, or maintaining a compact window.",
      },
      {
        id: "dry-run",
        title: "Dry run note",
        body: "TODO(core): store dry-run tables as structured editor blocks so problem pages can render them consistently.",
      },
    ],
    code: "while (left < right) {\n  if (shouldMoveLeft()) left += 1;\n  else right -= 1;\n}",
  },
  {
    title: "Binary search decisions",
    slug: "binary-search-decisions",
    summary:
      "A decision tree for exact match, lower bound, upper bound, answer-space search, and monotonic predicates.",
    type: "dsa",
    group: "Searching",
    groupSlug: "searching",
    difficulty: "intermediate",
    readTime: "9 min",
    tags: ["binary-search", "searching", "patterns"],
    status: "published",
    updatedAt: "2026-07-02",
    href: "/dsa/searching/binary-search-decisions",
    relatedSlugs: ["two-pointer-patterns"],
    sections: [
      {
        id: "predicate",
        title: "Predicate first",
        body: "For answer-space search, write the monotonic predicate before writing the loop. The loop only exists to find the boundary.",
      },
      {
        id: "handoff",
        title: "Core handoff",
        body: "TODO(core): link each DSA topic to solved problems through related_content rows.",
      },
    ],
  },
  {
    title: "Valid palindrome",
    slug: "valid-palindrome",
    summary:
      "A small two-pointer walkthrough with normalization, pointer movement, edge cases, and complexity notes.",
    type: "problem",
    group: "LeetCode",
    groupSlug: "leetcode",
    difficulty: "beginner",
    readTime: "4 min",
    tags: ["leetcode", "two-pointers", "strings"],
    status: "published",
    updatedAt: "2026-07-01",
    href: "/problems/leetcode/valid-palindrome",
    relatedSlugs: ["two-pointer-patterns"],
    problem: {
      platform: "LeetCode",
      pattern: "two pointers",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
    },
    sections: [
      {
        id: "approach",
        title: "Approach",
        body: "Normalize comparisons while walking from both ends. Move inward only after the current pair is accepted or skipped.",
      },
      {
        id: "handoff",
        title: "Core handoff",
        body: "TODO(core): parse problem metadata into problem_metadata and render platform links from stored URLs.",
      },
    ],
    code: "while (left < right) {\n  if (!isAlphaNum(s[left])) left++;\n  else if (!isAlphaNum(s[right])) right--;\n  else if (lower(s[left]) !== lower(s[right])) return false;\n  else { left++; right--; }\n}",
  },
  {
    title: "Longest substring without repeat",
    slug: "longest-substring-without-repeat",
    summary:
      "Sliding window solution with duplicate tracking, window repair, and a compact complexity explanation.",
    type: "problem",
    group: "LeetCode",
    groupSlug: "leetcode",
    difficulty: "intermediate",
    readTime: "5 min",
    tags: ["leetcode", "sliding-window", "strings"],
    status: "published",
    updatedAt: "2026-06-30",
    href: "/problems/leetcode/longest-substring-without-repeat",
    relatedSlugs: ["two-pointer-patterns"],
    problem: {
      platform: "LeetCode",
      pattern: "sliding window",
      timeComplexity: "O(n)",
      spaceComplexity: "O(k)",
    },
    sections: [
      {
        id: "window",
        title: "Window repair",
        body: "When a duplicate appears, move the left boundary just past the previous duplicate index. Do not shrink one step at a time if the index map is available.",
      },
      {
        id: "handoff",
        title: "Core handoff",
        body: "TODO(core): connect platform filters to the public search index so problem pages and search stay aligned.",
      },
    ],
  },
  {
    title: "Git rescue commands",
    slug: "git-rescue-commands",
    summary:
      "Clean ways to inspect history, recover work, split branches, and avoid destructive defaults.",
    type: "cheatsheet",
    group: "Tooling",
    groupSlug: "tooling",
    difficulty: "beginner",
    readTime: "3 min",
    tags: ["git", "terminal", "workflow"],
    status: "published",
    updatedAt: "2026-07-06",
    href: "/cheatsheets/git-rescue-commands",
    relatedSlugs: ["route-handlers-checklist"],
    sections: [
      {
        id: "inspect",
        title: "Inspect before moving",
        body: "Use log, status, and diff commands before any history operation. Know where the branch pointer is before moving it.",
      },
      {
        id: "handoff",
        title: "Core handoff",
        body: "TODO(core): add copy buttons to code blocks after the markdown renderer owns code block rendering.",
      },
    ],
    code: "git status --short\ngit log --oneline --decorate --graph -12\ngit diff --stat",
  },
  {
    title: "Postgres index cheatsheet",
    slug: "postgres-index-cheatsheet",
    summary:
      "A scannable index selection guide for equality checks, ranges, sort order, text search, and uniqueness.",
    type: "cheatsheet",
    group: "Databases",
    groupSlug: "databases",
    difficulty: "intermediate",
    readTime: "4 min",
    tags: ["postgres", "indexes", "sql"],
    status: "published",
    updatedAt: "2026-06-29",
    href: "/cheatsheets/postgres-index-cheatsheet",
    relatedSlugs: ["react-state-boundaries"],
    sections: [
      {
        id: "choice",
        title: "Choose by query",
        body: "Indexes should follow real query shapes. Start from WHERE, JOIN, ORDER BY, and uniqueness constraints, not from table names.",
      },
      {
        id: "handoff",
        title: "Core handoff",
        body: "TODO(core): add DB-backed tags so cheatsheets can be filtered by stack area.",
      },
    ],
  },
  {
    title: "Full-stack roadmap",
    slug: "full-stack-roadmap",
    summary:
      "A staged path through fundamentals, frontend, backend, databases, auth, deployment, and portfolio-ready projects.",
    type: "roadmap",
    group: "Learning paths",
    groupSlug: "learning-paths",
    difficulty: "beginner",
    readTime: "10 min",
    tags: ["roadmap", "full-stack", "projects"],
    status: "draft",
    updatedAt: "2026-07-06",
    href: "/roadmaps",
    relatedSlugs: ["nextjs-rendering-notes", "postgres-index-cheatsheet"],
    sections: [
      {
        id: "sequence",
        title: "Sequence",
        body: "Learn one thin vertical slice at a time: route, component, data model, mutation, auth rule, deploy path.",
      },
      {
        id: "handoff",
        title: "Core handoff",
        body: "TODO(core): model roadmap steps as ordered related_content rows or a dedicated roadmap_steps table.",
      },
    ],
  },
];

export const collections: Collection[] = [
  {
    title: "React",
    slug: "react",
    description:
      "Component patterns, state ownership, rendering tradeoffs, and frontend architecture notes.",
    href: "/technologies/react",
    type: "technology",
    tags: ["frontend", "react"],
    noteSlugs: ["react-state-boundaries"],
  },
  {
    title: "Next.js",
    slug: "nextjs",
    description:
      "Routing, rendering, API handlers, caching, server components, and production app notes.",
    href: "/technologies/nextjs",
    type: "technology",
    tags: ["frontend", "full-stack"],
    noteSlugs: ["nextjs-rendering-notes", "route-handlers-checklist"],
  },
  {
    title: "Arrays",
    slug: "arrays",
    description:
      "Traversal, pointer movement, windows, prefix state, and mutation patterns.",
    href: "/dsa/arrays",
    type: "dsa",
    tags: ["dsa", "patterns"],
    noteSlugs: ["two-pointer-patterns"],
  },
  {
    title: "Searching",
    slug: "searching",
    description:
      "Binary search, bounds, answer-space search, and monotonic predicates.",
    href: "/dsa/searching",
    type: "dsa",
    tags: ["dsa", "binary-search"],
    noteSlugs: ["binary-search-decisions"],
  },
  {
    title: "LeetCode",
    slug: "leetcode",
    description:
      "Problem explanations with pattern notes, complexity, and solved approaches.",
    href: "/problems/leetcode",
    type: "problem",
    tags: ["practice", "leetcode"],
    noteSlugs: ["valid-palindrome", "longest-substring-without-repeat"],
  },
];

export const typeLabels: Record<ContentType, string> = {
  technology: "Technology",
  framework: "Framework",
  dsa: "DSA",
  problem: "Problem",
  cheatsheet: "Cheatsheet",
  roadmap: "Roadmap",
};

export const getPublishedNotes = () =>
  notes.filter((note) => note.status === "published");

export const getNotesByType = (type: ContentType) =>
  notes.filter((note) => note.type === type && note.status === "published");

export const getNotesByGroup = (groupSlug: string) =>
  notes.filter(
    (note) => note.groupSlug === groupSlug && note.status === "published",
  );

export const getNoteBySlug = (slug: string) =>
  notes.find((note) => note.slug === slug);

export const getCollection = (slug: string) =>
  collections.find((collection) => collection.slug === slug);

export const getRelatedNotes = (note: Note) =>
  note.relatedSlugs
    .map((slug) => getNoteBySlug(slug))
    .filter((related): related is Note => Boolean(related));
