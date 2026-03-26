import React from "react";
import Link from "next/link";
import Image from "next/image";
import { tinaField } from "tinacms/dist/react";
import type { Template } from "tinacms";
import { iconSchema } from "../../tina/fields/icon";
import { Icon } from "../icon";
import { sectionBlockSchemaField, textColorBlockSchemaField } from "../layout/section";

const LogoMark = ({ footer }: { footer: any }) => {
  if (footer.logoType === "image" && footer.logoImage) {
    return (
      <Image
        data-tina-field={tinaField(footer, "logoImage")}
        src={footer.logoImage}
        alt={footer.logoText || "logo"}
        width={120}
        height={40}
        className="h-10 w-auto object-contain"
      />
    );
  }
  return (
    <>
      <Icon
        tinaField={tinaField(footer, "logoIcon")}
        parentColor="default"
        data={{
          name: footer.logoIcon?.name,
          color: footer.logoIcon?.color,
          style: footer.logoIcon?.style,
        }}
      />
      <span data-tina-field={tinaField(footer, "logoText")} className="text-xl font-bold tracking-tight">
        {footer.logoText}
      </span>
    </>
  );
};

export const Footer = ({ data }: { data: any }) => {
  const footer = data;
  const design = footer.design || "design1";

  // Check for custom background/text colors
  const isBgColor = footer.background?.startsWith('#') || footer.background?.startsWith('rgb') || footer.background?.startsWith('hsl');
  const bgStyle = isBgColor && footer.background ? { backgroundColor: footer.background } : {};
  const isTextColor = footer.textColor?.startsWith('#') || footer.textColor?.startsWith('rgb') || footer.textColor?.startsWith('hsl');
  const textStyle = isTextColor && footer.textColor ? { color: footer.textColor } : {};
  const customStyles = { ...bgStyle, ...textStyle };

  // common parts
  const year = new Date().getFullYear();

  // Design 1: Classic Bottom Bar (similar to original)
  if (design === "design1") {
    const footerClass1 = isBgColor ? "border-t py-12" : "border-t bg-background/50 backdrop-blur-3xl py-12 dark:bg-transparent";
    return (
      <footer data-tina-field={tinaField(data)} style={customStyles} className={footerClass1}>
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            <div className="max-w-xs">
              <div className="flex items-center space-x-2 mb-4">
                <LogoMark footer={footer} />
              </div>
              <p data-tina-field={tinaField(data, "text")} className="mt-4 text-muted-foreground text-sm leading-relaxed">
                {footer.text}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-12 sm:gap-24">
              {footer.linkGroups && footer.linkGroups.map((group: any, idx: number) => (
                <div key={idx} data-tina-field={tinaField(group)}>
                  <h4 data-tina-field={tinaField(group, "title")} className="text-sm font-semibold uppercase tracking-wider">{group.title}</h4>
                  <ul className="mt-4 space-y-2">
                    {group.links?.map((item: any, i: number) => (
                      <li key={i}>
                        <Link href={item.href || '#'} className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                          <span data-tina-field={tinaField(item, "label")}>{item.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider">Social</h4>
                <div className="mt-4 flex gap-4">
                  {footer.social?.map((link: any, index: number) => (
                    <Link key={index} href={link.url || '#'} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                      <Icon tinaField={tinaField(link, "icon")} data={{ ...link.icon, size: 'small' }} />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground text-xs">
            <span>© {year} <span data-tina-field={tinaField(data, "logoText")}>{footer.logoText}</span>. All rights reserved.</span>
            <div className="flex gap-6">
              {footer.bottomLinks?.map((l: any, i: number) => (
                <Link key={i} href={l.href || '#'} className="hover:text-foreground">
                  <span data-tina-field={tinaField(l, "label")}>{l.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // Design 2: Minimal Centered
  if (design === "design2") {
    const footerClass2 = isBgColor ? "py-16 border-t mt-auto" : "bg-background py-16 border-t mt-auto";
    return (
      <footer data-tina-field={tinaField(data)} style={customStyles} className={footerClass2}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center items-center space-x-2 mb-6">
            <LogoMark footer={footer} />
          </div>
          
          <p data-tina-field={tinaField(data, "text")} className="text-sm leading-6 text-muted-foreground max-w-md mx-auto mb-10">
            {footer.text}
          </p>

          <nav className="mb-10 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm w-full" aria-label="Footer">
            {footer.linkGroups && footer.linkGroups[0]?.links?.map((item: any, idx: number) => (
              <Link key={idx} href={item.href || '#'} className="text-muted-foreground hover:text-foreground transition-colors">
                <span data-tina-field={tinaField(item, "label")}>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="mb-8 flex justify-center space-x-6">
            {footer.social?.map((link: any, index: number) => (
              <Link key={index} href={link.url || '#'} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                <span className="sr-only">{link.icon?.name}</span>
                <Icon tinaField={tinaField(link, "icon")} data={{ ...link.icon, size: 'small' }} />
              </Link>
            ))}
          </div>

          <p className="text-xs text-muted-foreground">
            &copy; {year} <span data-tina-field={tinaField(data, "logoText")}>{footer.logoText}</span>. All rights reserved. 
            {footer.bottomLinks && footer.bottomLinks.map((l: any, i: number) => (
              <span key={i}> &middot; <Link href={l.href || '#'} className="hover:text-foreground"><span data-tina-field={tinaField(l, "label")}>{l.label}</span></Link></span>
            ))}
          </p>
        </div>
      </footer>
    );
  }

  // Design 3: Dark Block with Newsletter / CTA vibe
  const footerClass3 = isBgColor ? "py-12 md:py-20" : "bg-foreground text-background py-12 md:py-20";
  return (
    <footer data-tina-field={tinaField(data)} style={customStyles} className={footerClass3}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <div className="flex items-center space-x-3">
              <LogoMark footer={footer} />
            </div>
            <p data-tina-field={tinaField(data, "text")} className="text-sm leading-6 opacity-75">
              {footer.text}
            </p>
            <div className="flex space-x-6">
              {footer.social?.map((link: any, index: number) => (
                <Link key={index} href={link.url || '#'} target="_blank" rel="noopener noreferrer" className="text-background hover:text-background/80 transition-colors">
                  <span className="sr-only">{link.icon?.name}</span>
                  <Icon tinaField={tinaField(link, "icon")} data={{ ...link.icon, size: 'small' }} />
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              {footer.linkGroups && footer.linkGroups.map((group: any, idx: number) => (
                <div key={idx} className={idx > 0 ? "mt-10 md:mt-0" : ""} data-tina-field={tinaField(group)}>
                  <h3 data-tina-field={tinaField(group, "title")} className="text-sm font-semibold leading-6">{group.title}</h3>
                  <ul role="list" className="mt-6 space-y-4">
                    {group.links?.map((item: any, i: number) => (
                      <li key={i}>
                        <Link href={item.href || '#'} className="text-sm leading-6 opacity-75 hover:opacity-100 transition-opacity">
                          <span data-tina-field={tinaField(item, "label")}>{item.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {/* CTA/Newsletter area */}
            <div className="mt-10 lg:mt-0 border-l border-background/20 pl-8">
              <h3 className="text-sm font-semibold leading-6">Subscribe</h3>
              <p className="mt-2 text-sm leading-6 opacity-75">Stay updated with our latest news and features.</p>
              <form className="mt-6 sm:flex sm:max-w-md">
                <label htmlFor="email-address" className="sr-only">Email address</label>
                <input
                  type="email"
                  name="email-address"
                  id="email-address"
                  autoComplete="email"
                  className="w-full min-w-0 appearance-none rounded-md border-0 bg-background/10 px-3 py-1.5 text-base text-background shadow-sm placeholder:text-background/50 focus:ring-2 focus:ring-inset focus:ring-background sm:w-64 sm:text-sm sm:leading-6"
                  placeholder="Enter your email"
                />
                <div className="mt-4 sm:ml-4 sm:mt-0 sm:shrink-0">
                  <button
                    type="button"
                    className="flex w-full items-center justify-center rounded-md bg-background text-foreground px-3 py-2 text-sm font-semibold shadow-sm hover:bg-background/90 focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    Subscribe
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-background/20 pt-8 sm:mt-20 flex flex-col md:flex-row justify-between items-center text-xs opacity-75">
          <p>&copy; {year} <span data-tina-field={tinaField(data, "logoText")}>{footer.logoText}</span>. All rights reserved.</p>
           <div className="flex gap-6 mt-4 md:mt-0">
            {footer.bottomLinks?.map((l: any, i: number) => (
              <Link key={i} href={l.href || '#'} className="hover:text-background"><span data-tina-field={tinaField(l, "label")}>{l.label}</span></Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export const footerBlockSchema: Template = {
  name: "footer",
  label: "Footer",
  ui: {
    previewSrc: "/blocks/footer.png",
    defaultItem: {
      design: "design1",
      logoText: "My Company",
      logoIcon: {
        name: "Tina",
        color: "orange",
        style: "float",
      },
      text: "Building the next generation of content-driven applications with TinaCMS and Next.js.",
      linkGroups: [
        {
          title: "Company",
          links: [
            { href: "/", label: "Home" },
            { href: "/about", label: "About" },
            { href: "/blog", label: "Blog" },
          ],
        },
        {
          title: "Resources",
          links: [
            { href: "/docs", label: "Documentation" },
            { href: "/features", label: "Features" },
            { href: "/support", label: "Support" },
          ],
        },
      ],
      social: [
        {
          url: "https://github.com",
          icon: { name: "FaGithub", color: "blue", style: "float" },
        },
        {
          url: "https://twitter.com",
          icon: { name: "FaXTwitter", color: "blue", style: "float" },
        },
        {
          url: "https://linkedin.com",
          icon: { name: "FaLinkedin", color: "blue", style: "float" },
        },
      ],
      bottomLinks: [
        { href: "/privacy", label: "Privacy Policy" },
        { href: "/terms", label: "Terms of Service" },
        { href: "/cookies", label: "Cookie Policy" },
      ],
    },
  },
  fields: [
    {
      type: "string",
      label: "Design Options",
      name: "design",
      options: [
        { label: "Design 1 - Classic Bottom Bar", value: "design1" },
        { label: "Design 2 - Minimal Centered", value: "design2" },
        { label: "Design 3 - Dark Block + Subscribe", value: "design3" },
      ],
    },
    {
      type: "string",
      label: "Logo Type",
      name: "logoType",
      options: [
        { label: "Icon", value: "icon" },
        { label: "Image", value: "image" },
      ],
    },
    {
      type: "image",
      label: "Logo Image",
      name: "logoImage",
      description: "Used when Logo Type is set to Image.",
    },
    sectionBlockSchemaField as any,
    textColorBlockSchemaField as any,
    {
      type: "string",
      label: "Logo Text",
      name: "logoText",
    },
    {
      ...iconSchema,
      name: "logoIcon",
      label: "Logo Icon"
    } as any,
    {
      type: "string",
      label: "Footer Text",
      name: "text",
      ui: {
        component: "textarea",
      },
    },
    {
      type: "object",
      label: "Link Groups",
      name: "linkGroups",
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.title || "Links" }),
      },
      fields: [
        {
          type: "string",
          label: "Group Title",
          name: "title",
        },
        {
          type: "object",
          label: "Links",
          name: "links",
          list: true,
          ui: {
            itemProps: (item) => ({ label: item?.label || "Link" }),
          },
          fields: [
            { type: "string", label: "Label", name: "label" },
            { type: "string", label: "Link URL", name: "href" },
          ],
        },
      ],
    },
    {
      type: "object",
      label: "Social Links",
      name: "social",
      list: true,
      ui: {
        itemProps: (item) => ({ label: item?.icon?.name || 'Social' }),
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
    {
      type: "object",
      label: "Bottom Legal Links",
      name: "bottomLinks",
      list: true,
      ui: {
        itemProps: (item: any) => ({ label: item?.label || 'Legal Link' }),
      },
      fields: [
        { type: "string", label: "Label", name: "label" },
        { type: "string", label: "Link URL", name: "href" },
      ]
    }
  ],
};
