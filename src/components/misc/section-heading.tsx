import { FC } from "react";
import { ScrambleText } from "./scramble-text";

type Props = {
  index: string;
  title: string;
  description: string;
  eyebrow?: string;
};

export const SectionHeading: FC<Props> = ({
  index,
  title,
  description,
  eyebrow,
}) => {
  return (
    <div className="border-primary/50 flex flex-col gap-3 border-l pl-4">
      <div className="text-muted-foreground flex flex-wrap items-center gap-3 text-xs font-medium">
        <span className="text-primary">{index}</span>
        <span className="bg-border h-px w-8" aria-hidden="true" />
        {eyebrow && <span>{eyebrow}</span>}
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          <ScrambleText text={title} />
        </h1>
        <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};
