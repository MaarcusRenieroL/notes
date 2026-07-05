# notes.maarcus.dev

A production-level developer learning platform and custom CMS for publishing structured software engineering notes, DSA explanations, coding problem solutions, and cheatsheets.

The goal is to build a clean, searchable, production-ready knowledge platform where content can be created from a protected admin dashboard and published directly to the public site.

---

## 1. Product Summary

**notes.maarcus.dev** is a structured learning library for:

- technology notes
- framework/tool documentation
- DSA concepts
- LeetCode / CodeChef / coding problem solutions
- cheatsheets
- interview preparation references

This is not a normal blog. Project breakdowns, personal posts, and engineering case studies belong in the main portfolio site.

```txt
maarcus.dev              -> portfolio, blogs, projects, case studies
notes.maarcus.dev        -> learning library, notes, DSA, problems, cheatsheets
notes.maarcus.dev/admin  -> protected CMS dashboard
```

---

## 2. Core Decision

This project will be built as a **production-level CMS**, not a static MDX-only site.

Content should be manageable from the deployed website itself.

That means the project needs:

- database
- authentication
- admin dashboard
- markdown editor
- media/file uploads
- public content rendering
- search/filtering
- SEO support

---

## 3. Tech Stack

### Frontend

- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui
- App Router

### Backend

- Next.js Route Handlers / Server Actions
- REST-style API where needed

### Database

- PostgreSQL

### ORM

- Drizzle ORM

### Auth

- Better Auth
- Admin-only authentication
- No public signup in v1

### Editor

- Markdown editor
- CodeMirror preferred
- Preview mode required

### File Storage

Use one of:

- Vercel Blob
- Cloudflare R2
- AWS S3

For VPS deployment later:

- local uploads
- MinIO

---

## 4. Main Content Types

### 4.1 Technology Notes

Used for topics like:

- JavaScript
- TypeScript
- React
- Next.js
- Node.js
- Java
- Spring Boot
- Docker
- AWS
- PostgreSQL

Fields:

- title
- slug
- summary
- content
- technology/category
- difficulty
- tags
- prerequisites
- related notes
- YouTube video link
- status: draft / published / archived

### 4.2 DSA Notes

Used for concepts like:

- arrays
- strings
- recursion
- linked list
- stack
- queue
- trees
- graphs
- dynamic programming
- sliding window
- binary search

Fields:

- title
- slug
- summary
- content
- pattern
- difficulty
- tags
- dry run
- complexity notes
- related problems
- status

### 4.3 Problem Solutions

Used for:

- LeetCode
- CodeChef
- HackerRank
- Codeforces

Fields:

- platform
- problem title
- problem URL
- difficulty
- tags
- pattern
- explanation
- approach
- code solution
- time complexity
- space complexity
- similar problems
- video explanation link
- status

### 4.4 Cheatsheets

Used for quick references:

- Git commands
- Docker commands
- SQL syntax
- JavaScript array methods
- Linux commands
- Spring Boot annotations

Fields:

- title
- slug
- summary
- content
- category
- tags
- status

---

## 5. Public Site Pages

Required public pages:

- `/`
- `/technologies`
- `/technologies/[technology]`
- `/technologies/[technology]/[slug]`
- `/dsa`
- `/dsa/[topic]`
- `/dsa/[topic]/[slug]`
- `/problems`
- `/problems/[platform]`
- `/problems/[platform]/[slug]`
- `/cheatsheets`
- `/cheatsheets/[slug]`
- `/search`

Public page features:

- clean documentation layout
- sidebar navigation
- table of contents
- breadcrumbs
- previous/next navigation
- related notes
- tags
- difficulty badges
- syntax-highlighted code blocks
- copy code button
- responsive design
- SEO metadata
- sitemap
- robots.txt

---

## 6. Admin CMS Pages

Required admin pages:

- `/admin`
- `/admin/content`
- `/admin/content/new`
- `/admin/content/[id]/edit`
- `/admin/categories`
- `/admin/tags`
- `/admin/media`
- `/admin/problems`
- `/admin/settings`

Admin features:

- protected login
- create content
- edit content
- save draft
- publish content
- archive content
- delete content
- manage categories
- manage tags
- upload media/files
- markdown editor
- live preview
- SEO fields
- slug generation
- status management

---

## 7. Authentication Rules

The CMS admin must be protected.

Rules:

- no public signup
- one admin user seeded manually
- admin routes must require authentication
- public users should not need accounts
- public comments, likes, bookmarks, and progress tracking are out of scope for v1

Protected routes:

```txt
/admin
/admin/content
/admin/categories
/admin/tags
/admin/media
/admin/settings
```

Public routes:

```txt
/
/technologies
/dsa
/problems
/cheatsheets
/search
```

---

## 8. Database Tables

Initial tables:

```txt
users
sessions
accounts
verification_tokens
content_items
categories
tags
content_tags
problem_metadata
related_content
media
```

### content_items

Main table for all published content.

Fields:

- id
- title
- slug
- summary
- content
- contentType
- status
- difficulty
- categoryId
- coverImage
- seoTitle
- seoDescription
- publishedAt
- createdAt
- updatedAt

Content types:

```txt
technology
dsa
problem
cheatsheet
```

Statuses:

```txt
draft
published
archived
```

### categories

Fields:

- id
- name
- slug
- description
- parentId
- createdAt
- updatedAt

### tags

Fields:

- id
- name
- slug
- createdAt
- updatedAt

### content_tags

Join table:

- contentId
- tagId

### problem_metadata

Fields:

- id
- contentId
- platform
- problemUrl
- difficulty
- pattern
- timeComplexity
- spaceComplexity

### related_content

Fields:

- id
- sourceContentId
- targetContentId
- relationType

Relation types:

```txt
prerequisite
next
related
similar_problem
```

### media

Fields:

- id
- fileName
- url
- provider
- mimeType
- size
- createdAt

---

## 9. Build Phases

### Phase 1 — Project Foundation

- [x] Create Next.js app using next-kit
- [x] Enable TypeScript
- [x] Enable Tailwind CSS
- [x] Add shadcn/ui
- [x] Setup clean folder structure
- [x] Add PostgreSQL
- [x] Add Drizzle ORM
- [ ] Add Better Auth
- [ ] Add environment variable validation
- [ ] Create base public layout
- [ ] Create base admin layout

### Phase 2 — Database and Auth

- [ ] Design Drizzle schema
- [ ] Create auth tables
- [ ] Create content tables
- [ ] Create category/tag tables
- [ ] Create media table
- [ ] Run migrations
- [ ] Create admin seed script
- [ ] Protect `/admin` routes
- [ ] Disable public signup
- [ ] Add logout flow

### Phase 3 — CMS Core

- [ ] Admin dashboard
- [ ] Content list page
- [ ] Create content page
- [ ] Edit content page
- [ ] Delete/archive content
- [ ] Draft/published status
- [ ] Slug generation
- [ ] Category selector
- [ ] Tag selector
- [ ] Content type selector
- [ ] Difficulty selector
- [ ] SEO fields

### Phase 4 — Markdown Editor

- [ ] Add markdown editor
- [ ] Add preview mode
- [ ] Add code block support
- [ ] Add syntax highlighting
- [ ] Add copy code button
- [ ] Add callout support
- [ ] Add YouTube embed support
- [ ] Add autosave later if needed

### Phase 5 — Public Rendering

- [ ] Public home page
- [ ] Technologies index
- [ ] Technology detail page
- [ ] DSA index
- [ ] DSA topic page
- [ ] Problems index
- [ ] Problem detail page
- [ ] Cheatsheets index
- [ ] Cheatsheet detail page
- [ ] Markdown renderer
- [ ] Table of contents
- [ ] Breadcrumbs
- [ ] Related content
- [ ] Previous/next navigation

### Phase 6 — Media Uploads

- [ ] Setup storage provider
- [ ] Add media upload endpoint
- [ ] Add media manager UI
- [ ] Store media metadata in DB
- [ ] Validate file type
- [ ] Validate file size
- [ ] Insert image/file URL into editor
- [ ] Secure admin-only uploads

### Phase 7 — Search and Filters

- [ ] Search by title
- [ ] Search by summary
- [ ] Search by content
- [ ] Filter by content type
- [ ] Filter by tag
- [ ] Filter by category
- [ ] Filter by difficulty
- [ ] Filter problems by platform
- [ ] Add search page

### Phase 8 — SEO and Polish

- [ ] Page metadata
- [ ] Open Graph metadata
- [ ] Sitemap
- [ ] robots.txt
- [ ] Canonical URLs
- [ ] Clean slugs
- [ ] Responsive design
- [ ] Loading states
- [ ] Empty states
- [ ] Error states
- [ ] 404 page
- [ ] Dark/light mode if needed

### Phase 9 — Deployment

- [ ] Setup production database
- [ ] Setup storage provider
- [ ] Setup environment variables
- [ ] Deploy app
- [ ] Run migrations
- [ ] Seed admin user
- [ ] Test admin login
- [ ] Test content publish flow
- [ ] Test media upload
- [ ] Test public rendering
- [ ] Test SEO metadata

---

## 10. Suggested Folder Structure

```txt
src
├── app
│   ├── (public)
│   │   ├── page.tsx
│   │   ├── technologies
│   │   ├── dsa
│   │   ├── problems
│   │   ├── cheatsheets
│   │   └── search
│   ├── admin
│   │   ├── page.tsx
│   │   ├── content
│   │   ├── categories
│   │   ├── tags
│   │   ├── media
│   │   └── settings
│   └── api
│       ├── content
│       ├── categories
│       ├── tags
│       ├── media
│       └── search
├── components
│   ├── ui
│   ├── public
│   ├── admin
│   └── editor
├── db
│   ├── schema.ts
│   ├── index.ts
│   └── migrations
├── lib
│   ├── auth
│   ├── markdown
│   ├── seo
│   ├── storage
│   └── utils
├── modules
│   ├── content
│   ├── categories
│   ├── tags
│   ├── media
│   └── problems
└── styles
```

---

## 11. API Routes

Initial API routes:

```txt
GET    /api/content
POST   /api/content
GET    /api/content/[id]
PATCH  /api/content/[id]
DELETE /api/content/[id]

GET    /api/categories
POST   /api/categories
PATCH  /api/categories/[id]
DELETE /api/categories/[id]

GET    /api/tags
POST   /api/tags
PATCH  /api/tags/[id]
DELETE /api/tags/[id]

POST   /api/media/upload
GET    /api/media

GET    /api/search
```

Use server actions if they are cleaner, but keep backend logic organized.

---

## 12. Non-Goals for V1

Do not build these in v1:

- public user accounts
- comments
- likes
- bookmarks
- progress tracking
- certificates
- payments
- subscriptions
- AI article generation
- team/multi-author workflow
- notification system
- mobile app
- complex analytics
- gamification

---

## 13. Quality Rules

- Content must load fast.
- Admin must be protected.
- Public pages must be SEO-friendly.
- Markdown rendering must be safe.
- File uploads must be validated.
- Slugs must be unique.
- Draft content must not appear publicly.
- Archived content must not appear publicly.
- Code blocks must be readable.
- The system should be simple enough to maintain solo.

---

## 14. First Milestone

The first usable version is complete when:

- [ ] Admin login works
- [ ] Admin can create a note
- [ ] Admin can save draft
- [ ] Admin can publish note
- [ ] Public page renders published note
- [ ] Draft content is hidden from public
- [ ] Tags/categories work
- [ ] Markdown renders cleanly
- [ ] Code blocks render cleanly
- [ ] One JavaScript note is published

---

## 15. First Content Target

Start with:

```txt
Technology: JavaScript
Topic: Variables
Slug: /technologies/javascript/variables
```

The first note should prove the full system works from admin creation to public rendering.

---

## 16. Delivery Checklist for Others

Anyone helping on this project should confirm:

- [ ] They understand this is a production CMS.
- [ ] They understand content is stored in PostgreSQL, not only MDX files.
- [ ] They understand `/admin` must be protected.
- [ ] They understand public users do not need accounts.
- [ ] They understand project blogs are not part of this app.
- [ ] They understand media files go to object storage.
- [ ] They understand v1 must stay focused.
- [ ] They do not add unnecessary SaaS features.
- [ ] They keep the CMS simple and reliable.

---

## 17. Current Priority

Build the system in this order:

```txt
database schema
auth
admin layout
create/edit content
markdown rendering
public content page
categories/tags
media upload
search
SEO
deployment
```

Do not start with advanced UI polish.

First make the full publish loop work:

```txt
login -> create -> draft -> publish -> public page visible
```
