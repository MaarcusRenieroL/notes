import { type FC } from "react";
import { EyeIcon, SaveIcon, SendIcon } from "lucide-react";
import { Button } from "~/components/ui/button";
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
  return (
    <div className="grid gap-6">
      <section className="grid gap-4 lg:grid-cols-[1fr_18rem]">
        <div className="border-border/65 bg-background/65 grid gap-4 border p-5">
          <label className="grid gap-2">
            <span className="text-sm font-medium">title</span>
            <input
              className={inputClass}
              defaultValue={initial?.title ?? ""}
              placeholder="note title"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium">summary</span>
            <textarea
              className={`${inputClass} min-h-28 py-3 leading-7`}
              defaultValue={initial?.summary ?? ""}
              placeholder="short public summary"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium">editor (markdown)</span>
            <textarea
              className={`${inputClass} min-h-96 py-3 font-mono leading-7`}
              defaultValue={
                initial?.content ??
                "## Outline\n\nWrite the note body in markdown."
              }
            />
          </label>
        </div>

        <aside className="grid h-fit gap-4">
          <div className="border-border/65 bg-card/45 grid gap-4 border p-4">
            <Button type="button" className="gap-2 rounded-none">
              <SaveIcon className="h-4 w-4" />
              save draft
            </Button>
            <Button
              type="button"
              variant="outline"
              className="gap-2 rounded-none"
            >
              <EyeIcon className="h-4 w-4" />
              preview
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="gap-2 rounded-none"
            >
              <SendIcon className="h-4 w-4" />
              publish
            </Button>
          </div>

          <div className="border-border/65 bg-card/45 grid gap-3 border p-4">
            <label className="grid gap-2">
              <span className="text-xs font-medium uppercase">slug</span>
              <input
                className={inputClass}
                defaultValue={initial?.slug ?? ""}
                placeholder="auto-generated-slug"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-xs font-medium uppercase">type</span>
              <select
                className={inputClass}
                defaultValue={initial?.contentType ?? "technology"}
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
                defaultValue={initial?.difficulty ?? "beginner"}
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
                defaultValue={initial?.categoryId ?? ""}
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
                defaultValue={initial?.tagSlugs.join(", ") ?? ""}
                placeholder="react, nextjs, routing"
              />
            </label>
          </div>

          <div className="border-border/65 bg-card/45 grid gap-3 border p-4">
            <h2 className="text-sm font-semibold">seo</h2>
            <input
              className={inputClass}
              defaultValue={initial?.seoTitle ?? ""}
              placeholder="seo title"
            />
            <textarea
              className={`${inputClass} min-h-24 py-3 leading-6`}
              defaultValue={initial?.seoDescription ?? ""}
              placeholder="seo description"
            />
          </div>
        </aside>
      </section>

      <section className="border-border/65 bg-background/65 grid gap-3 border p-5">
        <h2 className="text-lg font-semibold">
          {mode === "edit" ? "editing existing note" : "new draft"}
        </h2>
        <p className="text-muted-foreground text-sm leading-7">
          Fields are populated from the database. Save, publish, and archive
          actions are wired next.
        </p>
      </section>
    </div>
  );
};
