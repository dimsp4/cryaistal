"use client";


import { AppProgressBar } from "next-nprogress-bar";
import type * as React from "react";

import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>
    <AppProgressBar
      height="4px"
      color={"#A900F7"}
      options={{ showSpinner: false }}
      shallowRouting
    />{children}</NextThemesProvider>;
}
