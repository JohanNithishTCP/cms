import type { Collection } from "tinacms";
import { ColorPickerInput } from "../fields/color";
import { iconSchema } from "../fields/icon";

const Global: Collection = {
  label: "Site Settings",
  name: "global",
  path: "content/projects",
  format: "json",
  match: {
    include: "*/global/index",
  },
  ui: {
    router: ({ document }) => {
      // breadcrumbs: ['project-slug', 'global', 'index']
      const project = document._sys.breadcrumbs[0];
      return `/${project}`;
    },
  },
  fields: [
    {
      type: "object",
      label: "Header",
      name: "header",
      fields: [
        iconSchema as any,
        {
          type: "string",
          label: "Name",
          name: "name",
        },
        {
          type: "string",
          label: "Color",
          name: "color",
          options: [
            { label: "Default", value: "default" },
            { label: "Primary", value: "primary" },
          ],
        },
        {
          type: "object",
          label: "Nav Links",
          name: "nav",
          list: true,
          ui: {
            itemProps: (item) => {
              return { label: item?.label };
            },
            defaultItem: {
              href: "home",
              label: "Home",
            },
          },
          fields: [
            {
              type: "string",
              label: "Link",
              name: "href",
            },
            {
              type: "string",
              label: "Label",
              name: "label",
            },
          ],
        },
        {
          type: "object",
          label: "CTA Button",
          name: "cta",
          fields: [
            {
              type: "string",
              label: "Label",
              name: "label",
            },
            {
              type: "string",
              label: "Link",
              name: "href",
            },
          ],
        },
      ],
    },
    {
      type: "object",
      label: "Footer",
      name: "footer",
      fields: [
        {
          type: "string",
          label: "Footer Text",
          name: "text",
        },
        {
          type: "object",
          label: "Social Links",
          name: "social",
          list: true,
          ui: {
            itemProps: (item) => {
              return { label: item?.icon?.name || "undefined" };
            },
          },
          fields: [
            iconSchema as any,
            {
              type: "string",
              label: "Url",
              name: "url",
            },
          ],
        },
      ],
    },
    {
      type: "object",
      label: "Theme",
      name: "theme",
      // @ts-ignore
      fields: [
        {
          type: "string",
          label: "Primary Color",
          name: "color",
          ui: {
            component: ColorPickerInput,
          },
        },
        {
          type: "string",
          label: "Background Color",
          name: "backgroundColor",
          ui: {
            component: "color",
            colorFormat: "hex",
          },
        },
        {
          type: "string",
          label: "Text Color",
          name: "textColor",
          ui: {
            component: "color",
            colorFormat: "hex",
          },
        },
        {
          type: "string",
          name: "font",
          label: "Font Family",
          options: [
            { label: "System Sans", value: "sans" },
            { label: "Nunito", value: "nunito" },
            { label: "Lato", value: "lato" },
          ],
        },
        {
          type: "string",
          name: "darkMode",
          label: "Dark Mode",
          options: [
            { label: "System", value: "system" },
            { label: "Light", value: "light" },
            { label: "Dark", value: "dark" },
          ],
        },
      ],
    },
  ],
};

export default Global;
