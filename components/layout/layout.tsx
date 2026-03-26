import React, { PropsWithChildren } from "react";
import { LayoutProvider } from "./layout-context";
import client from "../../tina/__generated__/client";

type LayoutProps = PropsWithChildren & {
  rawPageData?: any;
  project?: string;
};

const fallbackGlobal = {
  header: null,
  footer: null,
  theme: { color: "blue", font: "sans", darkMode: "system" },
} as any;

export default async function Layout({ children, rawPageData, project }: LayoutProps) {
  let globalSettings: any = fallbackGlobal;
  if (project) {
    try {
      const { data: globalData } = await client.queries.global({
        relativePath: `${project}/global/index.json`,
      });
      globalSettings = globalData.global;
    } catch {
      // No global config yet for this project — use fallback
    }
  }

  const themeConfig = globalSettings?.theme || {};
  const globalBgColor = themeConfig.backgroundColor;
  const globalTextColor = themeConfig.textColor;

  return (
    <LayoutProvider globalSettings={globalSettings} pageData={rawPageData}>
      <main 
        className="min-h-screen flex flex-col"
        style={{
          ...(globalBgColor ? { backgroundColor: globalBgColor } : {}),
          ...(globalTextColor ? { color: globalTextColor } : {})
        }}
      >
        {children}
      </main>
    </LayoutProvider>
  );
}
