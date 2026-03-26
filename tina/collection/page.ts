import type { Collection } from 'tinacms';
import { heroBlockSchema } from '@/components/blocks/hero';
import { contentBlockSchema } from '@/components/blocks/content';
import { testimonialBlockSchema } from '@/components/blocks/testimonial';
import { featureBlockSchema } from '@/components/blocks/features';
import { videoBlockSchema } from '@/components/blocks/video';
import { calloutBlockSchema } from '@/components/blocks/callout';
import { statsBlockSchema } from '@/components/blocks/stats';
import { ctaBlockSchema } from '@/components/blocks/call-to-action';
import { swiperBlockSchema } from '@/components/blocks/swiper';
import { headerBlockSchema } from '@/components/blocks/header';
import { footerBlockSchema } from '@/components/blocks/footer';

const Page: Collection = {
  label: 'Pages',
  name: 'page',
  path: 'content/projects',
  format: 'mdx',
  match: {
    // Match only direct children of each project folder (e.g. default/home.mdx)
    // Excludes deeper paths like default/global/index.json
    include: '*/*',
  },
  ui: {
    router: ({ document }) => {
      const breadcrumbs = document._sys.breadcrumbs;
      if (breadcrumbs.length < 2 || !breadcrumbs[0] || !breadcrumbs[1]) {
        return undefined;
      }
      const [project, page] = breadcrumbs;
      if (page === 'home') return `/${project}`;
      return `/${project}/${page}`;
    },
  },
  fields: [
    {
      type: 'object',
      list: true,
      name: 'blocks',
      label: 'Sections',
      ui: {
        visualSelector: true,
      },
      templates: [
        headerBlockSchema,
        heroBlockSchema,
        calloutBlockSchema,
        featureBlockSchema,
        statsBlockSchema,
        ctaBlockSchema,
        contentBlockSchema,
        testimonialBlockSchema,
        videoBlockSchema,
        swiperBlockSchema,
        footerBlockSchema,
      ],
    },
  ],
};

export default Page;
