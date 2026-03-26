import type { Collection } from 'tinacms';

const Project: Collection = {
  label: 'Projects',
  name: 'project',
  path: 'content/projects',
  format: 'json',
  match: {
    // Only match direct-children JSON files, e.g. content/projects/default.json
    // Excludes content/projects/default/global/index.json (deeper path)
    include: '*',
  },
  ui: {
    // Preview the project home page when a project document is open
    router: ({ document }) => {
      const slug = document._sys.breadcrumbs[0];
      if (!slug) return undefined;
      return `/${slug}`;
    },
    // Auto-generate the filename (= project slug) from the Project Name field
    filename: {
      readonly: true,
      slugify: (values) => {
        const name = (values?.name as string) || 'new-project';
        return name
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || 'new-project';
      },
    },
    beforeSubmit: async ({ values, cms }: { values: any; cms: any }) => {
      const name = (values?.name as string) || 'new-project';
      const slug = name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'new-project';
        
      try {
        // Run completely asynchronously in the background so it doesn't block project creation
        fetch('/api/init-project', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ slug, name }),
        }).then((res) => {
          if (res.ok) {
            cms.alerts.success(`Auto-generated default pages for ${name}`);
          }
        });
      } catch (err) {
        console.error('Failed to auto-init project:', err);
      }
      
      return values;
    },
  },
  fields: [
    {
      type: 'string',
      label: 'Project Name',
      name: 'name',
      isTitle: true,
      required: true,
    },
    {
      type: 'string',
      label: 'Description',
      name: 'description',
      ui: {
        component: 'textarea',
      },
    },
  ],
};

export default Project;
