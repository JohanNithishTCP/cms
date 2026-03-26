import React from "react";
import { notFound } from "next/navigation";
import client from "@/tina/__generated__/client";
import Layout from "@/components/layout/layout";
import { Section } from "@/components/layout/section";
import ClientPage from "./client-page";

export const revalidate = 300;

export default async function Page({
  params,
}: {
  params: Promise<{ project: string; urlSegments: string[] }>;
}) {
  const { project, urlSegments } = await params;
  const filepath = urlSegments.join("/");

  let data;
  try {
    data = await client.queries.page({
      relativePath: `${project}/${filepath}.mdx`,
    });
  } catch {
    notFound();
  }

  return (
    <Layout rawPageData={data} project={project}>
      <Section>
        <ClientPage {...data} />
      </Section>
    </Layout>
  );
}

export async function generateStaticParams() {
  let pages = await client.queries.pageConnection();
  const allPages = pages;

  while (pages.data.pageConnection.pageInfo.hasNextPage) {
    pages = await client.queries.pageConnection({
      after: pages.data.pageConnection.pageInfo.endCursor,
    });
    if (!pages.data.pageConnection.edges) break;
    allPages.data.pageConnection.edges?.push(...pages.data.pageConnection.edges);
  }

  return (allPages.data.pageConnection.edges || [])
    .map((edge) => edge?.node?._sys.breadcrumbs || [])
    // breadcrumbs: ['project', 'page-name']
    .filter((b) => b.length === 2 && b[1] !== "home")
    .map((breadcrumbs) => ({
      project: breadcrumbs[0],
      urlSegments: [breadcrumbs[1]],
    }));
}
