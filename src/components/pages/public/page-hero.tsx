import { type FC, type ReactNode } from "react";
import { SectionHeading } from "~/components/misc/section-heading";

type PageHeroProps = {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export const PageHero: FC<PageHeroProps> = ({
  index,
  eyebrow,
  title,
  description,
  children,
}) => {
  return (
    <section className="border-border/65 bg-card/40 grid gap-7 border p-5 sm:p-7">
      <SectionHeading
        index={index}
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      {children}
    </section>
  );
};
