import { FC, ReactNode } from "react";
import { ThemeProvider } from "./theme-provider";
import { LenisProvider } from "./lenis-provider";
import { PageTransitionProvider } from "./page-transition-provider";

type Props = {
  children?: ReactNode;
};

export const Providers: FC<Props> = ({ children }) => {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <LenisProvider>
        <PageTransitionProvider>{children}</PageTransitionProvider>
      </LenisProvider>
    </ThemeProvider>
  );
};
