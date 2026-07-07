"use client";

import { useRouter } from "next/navigation";
import { type FC, useState, useTransition } from "react";
import { ArchiveIcon, SaveIcon, SendIcon, Trash2Icon } from "lucide-react";
import { RichTextEditor } from "~/components/editor/rich-text-editor";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { Textarea } from "~/components/ui/textarea";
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
  const [categoryId, setCategoryId] = useState(initial?.categoryId ?? "none");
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
      categoryId: categoryId === "none" ? null : categoryId,
      seoTitle,
      seoDescription,
      tags: tagsValue
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      problem:
        contentType === "problem"
          ? { platform, problemUrl, pattern, timeComplexity, spaceComplexity }
          : null,
    };
  }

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
      const savedId = await persist(
        status === "published" ? "published" : "draft",
      );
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
          <div className="grid gap-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(event) => onTitleChange(event.target.value)}
              placeholder="note title"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="summary">Summary</Label>
            <Textarea
              id="summary"
              className="min-h-28 leading-7"
              value={summary}
              onChange={(event) => setSummary(event.target.value)}
              placeholder="short public summary"
            />
          </div>

          <div className="grid gap-2">
            <Label>Editor</Label>
            <RichTextEditor value={content} onChange={setContent} />
          </div>

          {contentType === "problem" && (
            <div className="border-border/60 bg-card/40 grid gap-3 border p-4 sm:grid-cols-2">
              <h2 className="text-sm font-semibold sm:col-span-2">
                Problem metadata
              </h2>
              <Input
                value={platform}
                onChange={(event) => setPlatform(event.target.value)}
                placeholder="platform (e.g. LeetCode)"
              />
              <Input
                value={problemUrl}
                onChange={(event) => setProblemUrl(event.target.value)}
                placeholder="problem url"
              />
              <Input
                value={pattern}
                onChange={(event) => setPattern(event.target.value)}
                placeholder="pattern"
              />
              <Input
                value={timeComplexity}
                onChange={(event) => setTimeComplexity(event.target.value)}
                placeholder="time complexity"
              />
              <Input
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
              <Badge variant="secondary" className="capitalize">
                {status}
              </Badge>
            </div>
            <Button
              type="button"
              onClick={handleSaveDraft}
              disabled={pending}
              className="gap-2"
            >
              <SaveIcon className="h-4 w-4" />
              save
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={handlePublish}
              disabled={pending}
              className="gap-2"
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
                  className="gap-2"
                >
                  <ArchiveIcon className="h-4 w-4" />
                  archive
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleDelete}
                  disabled={pending}
                  className="text-destructive gap-2"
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
            <div className="grid gap-2">
              <Label htmlFor="slug">Slug</Label>
              <Input
                id="slug"
                value={slug}
                onChange={(event) => {
                  setSlug(event.target.value);
                  setSlugEdited(true);
                }}
                placeholder="auto-generated-slug"
              />
            </div>
            <div className="grid gap-2">
              <Label>Type</Label>
              <Select
                value={contentType}
                onValueChange={(value) =>
                  setContentType(value as ContentType)
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="technology">technology</SelectItem>
                  <SelectItem value="dsa">dsa</SelectItem>
                  <SelectItem value="problem">problem</SelectItem>
                  <SelectItem value="cheatsheet">cheatsheet</SelectItem>
                  <SelectItem value="roadmap">roadmap</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Difficulty</Label>
              <Select
                value={difficulty}
                onValueChange={(value) => setDifficulty(value as Difficulty)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">beginner</SelectItem>
                  <SelectItem value="intermediate">intermediate</SelectItem>
                  <SelectItem value="advanced">advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Category</Label>
              <Select value={categoryId} onValueChange={setCategoryId}>
                <SelectTrigger>
                  <SelectValue placeholder="— none —" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">— none —</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                value={tagsValue}
                onChange={(event) => setTagsValue(event.target.value)}
                placeholder="react, nextjs, routing"
              />
            </div>
          </div>

          <div className="border-border/65 bg-card/45 grid gap-3 border p-4">
            <h2 className="text-sm font-semibold">SEO</h2>
            <Input
              value={seoTitle}
              onChange={(event) => setSeoTitle(event.target.value)}
              placeholder="seo title"
            />
            <Textarea
              className="min-h-24 leading-6"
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
