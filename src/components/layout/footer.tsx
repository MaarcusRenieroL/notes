import { NAV_LINKS } from "~/libs/constants";
import { ScrambleText } from "../misc/scramble-text";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="border-border/60 flex w-full flex-col gap-5 border-t py-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between lg:items-center">
        <h1 className="text-2xl font-bold sm:text-3xl">
          <ScrambleText text="links" />
        </h1>
      </div>

      <div className="border-border/60 bg-card/35 grid w-full grid-cols-2 gap-3 border p-4 sm:flex sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-3">
        {NAV_LINKS.slice(1).map((link) => (
          <Link
            key={link}
            href={`/${link}`}
            className="text-muted-foreground hover:text-primary text-sm transition-colors duration-300"
          >
            {link}
          </Link>
        ))}
      </div>
    </footer>
  );
};
