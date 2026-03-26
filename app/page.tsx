import React from "react";
import Link from "next/link";
import client from "@/tina/__generated__/client";

export const revalidate = 300;

export default async function Home() {
  let projects = await client.queries.projectConnection();
  const allProjects = projects;

  while (projects.data.projectConnection.pageInfo.hasNextPage) {
    projects = await client.queries.projectConnection({
      after: projects.data.projectConnection.pageInfo.endCursor,
    });
    if (!projects.data.projectConnection.edges) break;
    allProjects.data.projectConnection.edges?.push(
      ...projects.data.projectConnection.edges
    );
  }

  const projectList = (allProjects.data.projectConnection.edges || [])
    .map((edge) => {
      const slug = edge?.node?._sys.breadcrumbs[0];
      const relativePath = edge?.node?._sys.relativePath;
      const name = (edge?.node as any)?.name || slug;
      const description = (edge?.node as any)?.description || '';
      return { slug, name, description, relativePath };
    })
    .filter((p) => !!p.slug);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-4xl">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-bold">Projects</h1>
            <p className="text-muted-foreground mt-1">Manage your website projects.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectList.map(({ slug, name, description, relativePath }) => {
            const adminEditUrl = `/admin/index.html#/collections/edit/project/${encodeURIComponent(relativePath ?? '')}`;
            // Opens TinaCMS admin directly inside this project's folder in the Pages collection
            const addPageUrl = `/admin/index.html#/collections/new/page/~/${slug}/`;

            return (
              <div
                key={slug}
                className="group flex flex-col rounded-2xl border bg-card shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                <Link href={`/${slug}`} className="block p-6 flex-1">
                  <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded">
                    /{slug}
                  </span>
                  <h2 className="text-lg font-semibold mt-3 group-hover:text-primary transition-colors">
                    {name}
                  </h2>
                  {description && (
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{description}</p>
                  )}
                </Link>

                {/* Per-project actions */}
                <div className="flex flex-wrap items-center gap-2 px-4 py-3 border-t bg-muted/30">
                  <Link
                    href={`/${slug}`}
                    className="flex-1 text-center text-xs font-medium text-muted-foreground hover:text-foreground transition-colors py-1"
                  >
                    Preview
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
