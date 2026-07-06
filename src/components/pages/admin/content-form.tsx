"use client";

import { useRouter } from "next/navigation";
import { type FC, useState, useTransition } from "react";
import {
  ArchiveIcon,
  SaveIcon,
  SendIcon,
  Trash2Icon,
} from "lucide-react";
import { Button } from "~/components/ui/button";
import { MetaChip } from "~/components/pages/public/meta-chip";
import { type ContentType, type Difficulty, type Status } from "~/libs/content";
import { slugify } from "~/libs/markdown";
import {
  archiveContent,
  deleteContent,
  publishContent,
  saveContent,
  type ContentInput,
} from "~/server/content/actions";
import { type EditableContent } from "~/server/content/admin-queries";

type ContentFormProps = {
  mode: "create" | "edit";
  initial: EditableContent | null;
  categories: Array<{ id: string; name: string }>;
};

const inputClass =
  "border-border/65 bg-background/60 text-foreground placeholder:text-muted-foreground min-h-10 w-full border px-3 text-sm";

export const ContentForm: FC<ContentFormProps> = ({
  mode,
  initial,
  categories,
}) => {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<{
    kind: "error" | "ok";
    text: string;
  } | null>(null);

  const [id, setId] = useState(initial?.id ?? "");
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(Boolean(initial?.slug));
  const [summary, setSummary] = useState(initial?.summary ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [contentType, setContentType] = useState<ContentType>(
    initial?.contentType ?? "technology",
  );
  const [difficulty, setDifficulty] = useState<Difficulty>(
    initial?.difficulty ?? "beginner",
  );
  const [categoryId, setCategoryId] = useState(initial?.categoryId ?? "");
  const [tagsValue, setTagsValue] = useState(
    initial?.tagSlugs.join(", ") ?? "",
  );
  const [seoTitle, setSeoTitle] = useState(initial?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(
    initial?.seoDescription ?? "",
  );
  const [status, setStatus] = useState<Status>(initial?.status ?? "draft");

  const [platform, setPlatform] = useState(initial?.problem?.platform ?? "");
  const [problemUrl, setProblemUrl] = useState(
    initial?.problem?.problemUrl ?? "",
  );
  const [pattern, setPattern] = useState(initial?.problem?.pattern ?? "");
  const [timeComplexity, setTimeComplexity] = useState(
    initial?.problem?.timeComplexity ?? "",
  );
  const [spaceComplexity, setSpaceComplexity] = useState(
    initial?.problem?.spaceComplexity ?? "",
  );

  function onTitleChange(value: string) {
    setTitle(value);
    if (!slugEdited) setSlug(slugify(value));
  }

  function buildInput(nextStatus: Status): ContentInput {
    return {
      id: id || undefined,
      title,
      slug,
      summary,
      content,
      contentType,
      status: nextStatus,
      difficulty,
      categoryId: categoryId || null,
      seoTitle,
      seoDescription,
      tags: tagsValue
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      problem:
        contentType === "problem"
          ? {
              platform,
              problemUrl,
              pattern,
              timeComplexity,
              spaceComplexity,
            }
          : null,
    };
  }

  // Persist current fields; returns the saved id or null on failure.
  async function persist(nextStatus: Status): Promise<string | null> {
    const result = await saveContent(buildInput(nextStatus));
    if (!result.ok) {
      setMessage({ kind: "error", text: result.error });
      return null;
    }
    setId(result.id);
    setStatus(nextStatus);
    return result.id;
  }

  function handleSaveDraft() {
    setMessage(null);
    startTransition(async () => {
      const savedId = await persist(status === "published" ? "published" : "draft");
      if (!savedId) return;
      setMessage({ kind: "ok", text: "Saved." });
      if (mode === "create") {
        router.replace(`/admin/content/${savedId}/edit`);
      }
      router.refresh();
    });
  }

  function handlePublish() {
    setMessage(null);
    startTransition(async () => {
      const savedId = await persist(status);
      if (!savedId) return;
      const result = await publishContent(savedId);
      if (!result.ok) {
        setMessage({ kind: "error", text: result.error });
        return;
      }
      setStatus("published");
      setMessage({ kind: "ok", text: "Published." });
      if (mode === "create") {
        router.replace(`/admin/content/${savedId}/edit`);
      }
      router.refresh();
    });
  }

  function handleArchive() {
    if (!id) return;
    setMessage(null);
    startTransition(async () => {
      const result = await archiveContent(id);
      if (!result.ok) {
        setMessage({ kind: "error", text: result.error });
        return;
      }
      setStatus("archived");
      setMessage({ kind: "ok", text: "Archived." });
      router.refresh();
    });
  }

  function handleDelete() {
    if (!id) return;
    setMessage(null);
    startTransition(async () => {
      const result = await deleteContent(id);
      if (!result.ok) {
        setMessage({ kind: "error", text: result.error });
        return;
      }
      router.replace("/admin/content");
    });
  }

  return (
    <div className="grid gap-6">
      <section className="grid gap-4 lg:grid-cols-[1fr_18rem]">
        <div className="border-border/65 bg-background/65 grid gap-4 border p-5">
          <label className="grid gap-2">
            <span className="text-sm font-medium">title</span>
            <input
              className={inputClass}
              value={title}
              onChange={(event) => onTitleChange(event.target.value)}
              placeholder="note title"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium">summary</span>
            <textarea
              className={`${inputClass} min-h-28 py-3 leading-7`}
              value={summary}
              onChange={(event) => setSummary(event.target.value)}
              placeholder="short public summary"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium">editor (markdown)</span>
            <textarea
              className={`${inputClass} min-h-96 py-3 font-mono leading-7`}
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder="## Outline&#10;&#10;Write the note body in markdown."
            />
          </label>

          {contentType === "problem" && (
            <div className="border-border/60 bg-card/40 grid gap-3 border p-4 sm:grid-cols-2">
              <h2 className="text-sm font-semibold sm:col-span-2">
                problem metadata
              </h2>
              <input
                className={inputClass}
                value={platform}
                onChange={(event) => setPlatform(event.target.value)}
                placeholder="platform (e.g. LeetCode)"
              />
              <input
                className={inputClass}
                value={problemUrl}
                onChange={(event) => setProblemUrl(event.target.value)}
                placeholder="problem url"
              />
              <input
                className={inputClass}
                value={pattern}
                onChange={(event) => setPattern(event.target.value)}
                placeholder="pattern"
              />
              <input
                className={inputClass}
                value={timeComplexity}
                onChange={(event) => setTimeComplexity(event.target.value)}
                placeholder="time complexity"
              />
              <input
                className={inputClass}
                value={spaceComplexity}
                onChange={(event) => setSpaceComplexity(event.target.value)}
                placeholder="space complexity"
              />
            </div>
          )}
        </div>

        <aside className="grid h-fit gap-4">
          <div className="border-border/65 bg-card/45 grid gap-3 border p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase">status</span>
              <MetaChip className="text-primary">{status}</MetaChip>
            </div>
            <Button
              type="button"
              onClick={handleSaveDraft}
              disabled={pending}
              className="gap-2 rounded-none"
            >
              <SaveIcon className="h-4 w-4" />
              save
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={handlePublish}
              disabled={pending}
              className="gap-2 rounded-none"
            >
              <SendIcon className="h-4 w-4" />
              publish
            </Button>
            {mode === "edit" && (
              <>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleArchive}
                  disabled={pending}
                  className="gap-2 rounded-none"
                >
                  <ArchiveIcon className="h-4 w-4" />
                  archive
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleDelete}
                  disabled={pending}
                  className="text-destructive gap-2 rounded-none"
                >
                  <Trash2Icon className="h-4 w-4" />
                  delete
                </Button>
              </>
            )}
            {message && (
              <p
                className={
                  message.kind === "error"
                    ? "text-destructive text-sm"
                    : "text-primary text-sm"
                }
              >
                {message.text}
              </p>
            )}
          </div>

          <div className="border-border/65 bg-card/45 grid gap-3 border p-4">
            <label className="grid gap-2">
              <span className="text-xs font-medium uppercase">slug</span>
              <input
                className={inputClass}
                value={slug}
                onChange={(event) => {
                  setSlug(event.target.value);
                  setSlugEdited(true);
                }}
                placeholder="auto-generated-slug"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-xs font-medium uppercase">type</span>
              <select
                className={inputClass}
                value={contentType}
                onChange={(event) =>
                  setContentType(event.target.value as ContentType)
                }
              >
                <option value="technology">technology</option>
                <option value="dsa">dsa</option>
                <option value="problem">problem</option>
                <option value="cheatsheet">cheatsheet</option>
                <option value="roadmap">roadmap</option>
              </select>
            </label>
            <label className="grid gap-2">
              <span className="text-xs font-medium uppercase">difficulty</span>
              <select
                className={inputClass}
                value={difficulty}
                onChange={(event) =>
                  setDifficulty(event.target.value as Difficulty)
                }
              >
                <option value="beginner">beginner</option>
                <option value="intermediate">intermediate</option>
                <option value="advanced">advanced</option>
              </select>
            </label>
            <label className="grid gap-2">
              <span className="text-xs font-medium uppercase">category</span>
              <select
                className={inputClass}
                value={categoryId}
                onChange={(event) => setCategoryId(event.target.value)}
              >
                <option value="">— none —</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2">
              <span className="text-xs font-medium uppercase">tags</span>
              <input
                className={inputClass}
                value={tagsValue}
                onChange={(event) => setTagsValue(event.target.value)}
                placeholder="react, nextjs, routing"
              />
            </label>
          </div>

          <div className="border-border/65 bg-card/45 grid gap-3 border p-4">
            <h2 className="text-sm font-semibold">seo</h2>
            <input
              className={inputClass}
              value={seoTitle}
              onChange={(event) => setSeoTitle(event.target.value)}
              placeholder="seo title"
            />
            <textarea
              className={`${inputClass} min-h-24 py-3 leading-6`}
              value={seoDescription}
              onChange={(event) => setSeoDescription(event.target.value)}
              placeholder="seo description"
            />
          </div>
        </aside>
      </section>
    </div>
  );
};
