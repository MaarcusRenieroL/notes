import { CheckCircle2Icon, Clock3Icon, TerminalSquareIcon } from "lucide-react";
import { type FC } from "react";

const workflow = [
  "write searchable notes with tags, difficulty, status, and summaries",
  "connect explanations to problems, technologies, and roadmaps",
  "publish public pages with breadcrumbs, related notes, and SEO metadata",
] as const;

export const PublishingFlow: FC = () => {
  return (
    <section className="border-border/65 bg-background/65 grid gap-8 border p-5 sm:p-7 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="flex flex-col justify-between gap-6">
        <div className="grid gap-3">
          <div className="text-primary flex items-center gap-2 text-xs font-medium uppercase">
            <TerminalSquareIcon className="h-4 w-4" />
            publishing flow
          </div>
          <h2 className="text-3xl font-bold tracking-tight">
            from rough learning to reusable reference
          </h2>
        </div>

        <p className="text-muted-foreground text-sm leading-7">
          the homepage is shaped around the final public site: clean docs
          navigation, searchable indexes, related content, tags, difficulty, and
          code-heavy pages that are easy to scan.
        </p>
      </div>

      <div className="grid gap-3">
        {workflow.map((item, index) => (
          <div
            key={item}
            className="border-border/60 bg-card/45 flex items-start gap-4 border p-4"
          >
            <span className="border-primary/35 bg-primary/10 text-primary grid size-9 shrink-0 place-items-center border text-sm font-semibold">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="flex flex-1 items-start justify-between gap-4">
              <span className="text-sm leading-6">{item}</span>
              {index < 2 ? (
                <Clock3Icon className="text-muted-foreground mt-1 h-4 w-4 shrink-0" />
              ) : (
                <CheckCircle2Icon className="text-primary mt-1 h-4 w-4 shrink-0" />
              )}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
