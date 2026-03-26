import React from "react";
import { notFound } from "next/navigation";
import client from "@/tina/__generated__/client";
import Layout from "@/components/layout/layout";
import ClientPage from "./[...urlSegments]/client-page";

export const revalidate = 300;

export default async function ProjectHome({
  params,
}: {
  params: Promise<{ project: string }>;
}) {
  const { project } = await params;

  let data;
  try {
    data = await client.queries.page({
      relativePath: `${project}/home.mdx`,
    });
  } catch {
    notFound();
  }

  return (
    <Layout rawPageData={data} project={project}>
      <ClientPage {...data} />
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

  // Return one entry per unique project that has a home.mdx
  const projects = new Set<string>();
  allPages.data.pageConnection.edges?.forEach((edge) => {
    const breadcrumbs = edge?.node?._sys.breadcrumbs || [];
    // breadcrumbs: ['project', 'page-name']
    if (breadcrumbs.length === 2 && breadcrumbs[1] === "home") {
      projects.add(breadcrumbs[0]);
    }
  });

  return Array.from(projects).map((project) => ({ project }));
}
