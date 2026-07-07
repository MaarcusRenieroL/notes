// Seed data for the CMS. This is the initial content library that gets written
// into Postgres by `npm run db:seed`. After seeding, all reads come from the
// database; this file only exists to bootstrap a fresh environment.

export type SeedContentType =
  | "technology"
  | "dsa"
  | "problem"
  | "cheatsheet"
  | "roadmap";

export type SeedDifficulty = "beginner" | "intermediate" | "advanced";

export type SeedNote = {
  title: string;
  slug: string;
  summary: string;
  type: SeedContentType;
  group: string;
  groupSlug: string;
  difficulty: SeedDifficulty;
  tags: string[];
  status: "draft" | "published" | "archived";
  updatedAt: string;
  sections: Array<{ id: string; title: string; body: string }>;
  code?: string;
  relatedSlugs: string[];
  seoTitle?: string;
  seoDescription?: string;
  problem?: {
    platform: string;
    problemUrl?: string;
    pattern: string;
    timeComplexity: string;
    spaceComplexity: string;
  };
};

export type SeedCollection = {
  title: string;
  slug: string;
  description: string;
  type: SeedContentType;
};

export const seedCollections: SeedCollection[] = [
  {
    title: "React",
    slug: "react",
    description:
      "Component patterns, state ownership, rendering tradeoffs, and frontend architecture notes.",
    type: "technology",
  },
  {
    title: "Next.js",
    slug: "nextjs",
    description:
      "Routing, rendering, API handlers, caching, server components, and production app notes.",
    type: "technology",
  },
  {
    title: "Arrays",
    slug: "arrays",
    description:
      "Traversal, pointer movement, windows, prefix state, and mutation patterns.",
    type: "dsa",
  },
  {
    title: "Searching",
    slug: "searching",
    description:
      "Binary search, bounds, answer-space search, and monotonic predicates.",
    type: "dsa",
  },
  {
    title: "LeetCode",
    slug: "leetcode",
    description:
      "Problem explanations with pattern notes, complexity, and solved approaches.",
    type: "problem",
  },
  {
    title: "Tooling",
    slug: "tooling",
    description:
      "Command line workflows, git recovery, and everyday developer tooling references.",
    type: "cheatsheet",
  },
  {
    title: "Databases",
    slug: "databases",
    description:
      "Index selection, query shapes, schema design, and SQL performance references.",
    type: "cheatsheet",
  },
  {
    title: "Learning paths",
    slug: "learning-paths",
    description:
      "Sequenced routes through fundamentals, frontend, backend, databases, and projects.",
    type: "roadmap",
  },
];

export const seedNotes: SeedNote[] = [
  {
    title: "Next.js rendering notes",
    slug: "nextjs-rendering-notes",
    summary:
      "Server components, caching, route boundaries, streaming, and the small rendering rules that keep pages predictable.",
    type: "technology",
    group: "Next.js",
    groupSlug: "nextjs",
    difficulty: "intermediate",
    tags: ["nextjs", "react", "rendering", "cache"],
    status: "published",
    updatedAt: "2026-07-06",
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
    ],
    code: "export async function getNote(slug: string) {\n  return db.query.contentItems.findFirst({\n    where: and(eq(contentItems.slug, slug), eq(contentItems.status, 'published')),\n  });\n}",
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
    tags: ["react", "state", "forms"],
    status: "published",
    updatedAt: "2026-07-05",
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
    tags: ["nextjs", "api", "validation"],
    status: "published",
    updatedAt: "2026-07-04",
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
        body: "Centralize admin route protection so UI pages and API mutations cannot drift apart. One `requireAdmin` helper, used everywhere.",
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
    tags: ["arrays", "two-pointers", "patterns"],
    status: "published",
    updatedAt: "2026-07-03",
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
        body: "Walk a small example by hand. Track both pointer indices and the invariant they preserve on every step.",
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
    tags: ["binary-search", "searching", "patterns"],
    status: "published",
    updatedAt: "2026-07-02",
    relatedSlugs: ["two-pointer-patterns"],
    sections: [
      {
        id: "predicate",
        title: "Predicate first",
        body: "For answer-space search, write the monotonic predicate before writing the loop. The loop only exists to find the boundary.",
      },
      {
        id: "bounds",
        title: "Bounds discipline",
        body: "Decide inclusive vs exclusive bounds once and keep them consistent. Off-by-one bugs come from mixing the two mid-loop.",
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
    tags: ["leetcode", "two-pointers", "strings"],
    status: "published",
    updatedAt: "2026-07-01",
    relatedSlugs: ["two-pointer-patterns"],
    problem: {
      platform: "LeetCode",
      problemUrl: "https://leetcode.com/problems/valid-palindrome/",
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
        id: "edges",
        title: "Edge cases",
        body: "Empty strings and strings with only punctuation are palindromes. Skip non-alphanumeric characters instead of failing on them.",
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
    tags: ["leetcode", "sliding-window", "strings"],
    status: "published",
    updatedAt: "2026-06-30",
    relatedSlugs: ["two-pointer-patterns"],
    problem: {
      platform: "LeetCode",
      problemUrl:
        "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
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
        id: "complexity",
        title: "Complexity",
        body: "Each index enters and leaves the window once, so the scan is linear. The map stores at most one entry per distinct character.",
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
    tags: ["git", "terminal", "workflow"],
    status: "published",
    updatedAt: "2026-07-06",
    relatedSlugs: ["route-handlers-checklist"],
    sections: [
      {
        id: "inspect",
        title: "Inspect before moving",
        body: "Use log, status, and diff commands before any history operation. Know where the branch pointer is before moving it.",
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
    tags: ["postgres", "indexes", "sql"],
    status: "published",
    updatedAt: "2026-06-29",
    relatedSlugs: ["react-state-boundaries"],
    sections: [
      {
        id: "choice",
        title: "Choose by query",
        body: "Indexes should follow real query shapes. Start from WHERE, JOIN, ORDER BY, and uniqueness constraints, not from table names.",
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
    tags: ["roadmap", "full-stack", "projects"],
    status: "published",
    updatedAt: "2026-07-06",
    relatedSlugs: ["nextjs-rendering-notes", "postgres-index-cheatsheet"],
    sections: [
      {
        id: "how-to-use",
        title: "How to use this path",
        body: "Learn one thin vertical slice at a time: a route, a component, a data model, a mutation, an auth rule, and a deploy step. Ship something small end to end before widening.",
      },
      {
        id: "stage-1-foundations",
        title: "Stage 1 — Foundations",
        body: "HTML structure, CSS layout with flexbox and grid, and modern JavaScript: variables, functions, arrays, objects, promises, and modules. Build a static multi-page site by hand.",
      },
      {
        id: "stage-2-frontend",
        title: "Stage 2 — Frontend",
        body: "TypeScript basics, React components and state, then Next.js routing, server components, and data fetching. Build a small app with real navigation and forms.",
      },
      {
        id: "stage-3-backend",
        title: "Stage 3 — Backend and data",
        body: "Node.js, HTTP and REST, PostgreSQL, and an ORM like Drizzle. Model data, write queries, and expose them through route handlers or server actions.",
      },
      {
        id: "stage-4-auth-deploy",
        title: "Stage 4 — Auth and deployment",
        body: "Add authentication, protect routes, then deploy with a hosted database and object storage. Wire environment variables and run migrations in production.",
      },
      {
        id: "stage-5-projects",
        title: "Stage 5 — Portfolio projects",
        body: "Build two or three complete apps you would show an employer. Focus on clean data flow, accessible UI, tests for critical paths, and a readable README.",
      },
    ],
  },
  {
    title: "DSA beginner path",
    slug: "dsa-beginner-path",
    summary:
      "A sequenced route through the core data structures and patterns you need before tackling interview problem sets.",
    type: "roadmap",
    group: "Learning paths",
    groupSlug: "learning-paths",
    difficulty: "beginner",
    tags: ["roadmap", "dsa", "interview"],
    status: "published",
    updatedAt: "2026-07-05",
    relatedSlugs: ["two-pointer-patterns", "binary-search-decisions"],
    sections: [
      {
        id: "mindset",
        title: "Mindset",
        body: "Recognize patterns, not problems. For each topic, learn the invariant it maintains and the shape of input that signals it, then solve five to ten problems before moving on.",
      },
      {
        id: "step-1-arrays-strings",
        title: "Step 1 — Arrays and strings",
        body: "Traversal, prefix sums, and in-place mutation. Learn the two-pointer and sliding-window patterns and where each one applies.",
      },
      {
        id: "step-2-hashing",
        title: "Step 2 — Hashing",
        body: "Hash maps and sets for frequency counting, dedupe, and O(1) lookups. This unlocks a large share of easy and medium problems.",
      },
      {
        id: "step-3-searching-sorting",
        title: "Step 3 — Searching and sorting",
        body: "Binary search on arrays and on the answer space, plus how sorting sets up two-pointer and greedy solutions.",
      },
      {
        id: "step-4-linear-structures",
        title: "Step 4 — Stacks, queues, linked lists",
        body: "Monotonic stacks, queue-based traversal, and pointer manipulation on linked lists. Practice reversing and detecting cycles.",
      },
      {
        id: "step-5-trees-graphs",
        title: "Step 5 — Trees and graphs",
        body: "Recursion, DFS and BFS, and the traversal templates that carry into dynamic programming later.",
      },
    ],
  },
];
