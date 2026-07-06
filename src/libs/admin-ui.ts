import {
  DatabaseIcon,
  DraftingCompassIcon,
  FileTextIcon,
  ImageIcon,
  LinkIcon,
  SettingsIcon,
  TagsIcon,
} from "lucide-react";

export const adminNavItems = [
  { label: "dashboard", href: "/admin", Icon: DatabaseIcon },
  { label: "content", href: "/admin/content", Icon: FileTextIcon },
  { label: "categories", href: "/admin/categories", Icon: DraftingCompassIcon },
  { label: "tags", href: "/admin/tags", Icon: TagsIcon },
  { label: "media", href: "/admin/media", Icon: ImageIcon },
  { label: "problems", href: "/admin/problems", Icon: LinkIcon },
  { label: "settings", href: "/admin/settings", Icon: SettingsIcon },
] as const;

export const integrationHints = [
  "Every /admin route and mutation runs behind the same requireAdmin guard.",
  "Content, categories, tags, media, and problem metadata all read from Postgres.",
  "Draft saves, publish, archive, and delete are explicit server actions.",
  "Slugs are generated from the title on create, then editable before publish.",
] as const;
