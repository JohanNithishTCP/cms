"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { tinaField } from "tinacms/dist/react";
import type { Template } from "tinacms";
import { iconSchema } from "../../tina/fields/icon";
import { Icon } from "../icon";
import { sectionBlockSchemaField, textColorBlockSchemaField } from "../layout/section";

const LogoMark = ({ header }: { header: any }) => {
  if (header.logoType === "image" && header.logoImage) {
    return (
      <Image
        data-tina-field={tinaField(header, "logoImage")}
        src={header.logoImage}
        alt={header.name || "logo"}
        width={120}
        height={40}
        className="h-10 w-auto object-contain"
      />
    );
  }
  return (
    <>
      <Icon
        tinaField={tinaField(header, "icon")}
        parentColor={header.color!}
        data={{
          name: header.icon?.name,
          color: header.icon?.color,
          style: header.icon?.style,
        }}
      />
      <span data-tina-field={tinaField(header, "name")}>{header.name}</span>
    </>
  );
};

export const Header = ({ data }: { data: any }) => {
  const [menuState, setMenuState] = React.useState(false);
  const header = data;
  const design = header.design || "design1";

  const isBgColor = header.background?.startsWith('#') || header.background?.startsWith('rgb') || header.background?.startsWith('hsl');
  const bgStyle = isBgColor && header.background ? { backgroundColor: header.background } : {};
  const isTextColor = header.textColor?.startsWith('#') || header.textColor?.startsWith('rgb') || header.textColor?.startsWith('hsl');
  const textStyle = isTextColor && header.textColor ? { color: header.textColor } : {};
  const customStyles = { ...bgStyle, ...textStyle };
  // If custom background is set, we may want to alter default background classes to avoid clashes
  const dynamicNavClass = isBgColor ? "relative z-20 w-full border-b backdrop-blur-3xl" : "bg-background/50 relative z-20 w-full border-b backdrop-blur-3xl";

  // Design 1: Default layout from before
  if (design === "design1") {
    return (
      <header data-tina-field={tinaField(data)} style={customStyles}>
        <nav
          data-state={menuState && "active"}
          className={dynamicNavClass}
        >
          <div className="mx-auto max-w-6xl px-6 transition-all duration-300">
            <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
              <div className="flex w-full items-center justify-between gap-12">
                <Link
                  href="/"
                  aria-label="home"
                  className="flex items-center space-x-2"
                >
                  <LogoMark header={header} />
                </Link>

                <button
                  onClick={() => setMenuState(!menuState)}
                  aria-label={menuState == true ? "Close Menu" : "Open Menu"}
                  className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden"
                >
                  <Menu className="in-data-[state=active]:rotate-180 in-data-[state=active]:scale-0 in-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
                  <X className="in-data-[state=active]:rotate-0 in-data-[state=active]:scale-100 in-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
                </button>

                <div className="hidden lg:flex items-center gap-8">
                  <ul className="flex gap-8 text-sm">
                    {header.nav?.map((item: any, index: number) => (
                      <li key={index}>
                        <Link
                          href={item?.href || ""}
                          className="text-muted-foreground hover:text-accent-foreground block duration-150"
                        >
                          <span data-tina-field={tinaField(item, "label")}>{item?.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {header.cta?.label && (
                    <Link
                      href={header.cta.href || ""}
                      className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
                    >
                      <span data-tina-field={tinaField(header.cta, "label")}>{header.cta.label}</span>
                    </Link>
                  )}
                </div>
              </div>

              {/* Mobile Navigation */}
              <div className="bg-background/80 backdrop-blur-xl in-data-[state=active]:block lg:in-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border p-6 shadow-2xl shadow-zinc-300/20 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none dark:shadow-none dark:lg:bg-transparent">
                <div className="lg:hidden">
                  <ul className="space-y-6 text-base">
                    {header.nav?.map((item: any, index: number) => (
                      <li key={index}>
                        <Link
                          href={item?.href || ""}
                          className="text-muted-foreground hover:text-accent-foreground block duration-150"
                        >
                          <span data-tina-field={tinaField(item, "label")}>{item?.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {header.cta?.label && (
                    <Link
                      href={header.cta.href || ""}
                      className="mt-6 inline-block bg-primary text-primary-foreground px-6 py-3 rounded-full text-center font-medium w-full"
                    >
                      <span data-tina-field={tinaField(header.cta, "label")}>{header.cta.label}</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
    );
  }

  // Design 2: Centered layout
  if (design === "design2") {
    const navClass2 = isBgColor ? "relative z-20 w-full border-b" : "bg-background relative z-20 w-full border-b";
    return (
      <header data-tina-field={tinaField(data)} style={customStyles}>
        <nav
          data-state={menuState && "active"}
          className={navClass2}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-20 items-center justify-between">
              {/* Left Side: Mobile Menu Button */}
              <div className="flex items-center lg:hidden">
                <button
                  onClick={() => setMenuState(!menuState)}
                  className="inline-flex items-center justify-center p-2 rounded-md text-muted-foreground hover:text-accent-foreground hover:bg-muted focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
                >
                  <span className="sr-only">Open main menu</span>
                  {menuState ? <X className="block h-6 w-6" aria-hidden="true" /> : <Menu className="block h-6 w-6" aria-hidden="true" />}
                </button>
              </div>

              {/* Center: Logo */}
              <div className="flex lg:flex-1 justify-center lg:justify-start">
                <Link href="/" className="flex items-center gap-2">
                  <LogoMark header={header} />
                </Link>
              </div>

              {/* Desktop Nav in the center */}
              <div className="hidden lg:flex flex-1 justify-center">
                <div className="flex space-x-8">
                  {header.nav?.map((item: any, index: number) => (
                    <Link
                      key={index}
                      href={item?.href || ""}
                      className="text-muted-foreground hover:text-accent-foreground px-3 py-2 rounded-md text-sm font-medium transition-colors"
                    >
                      <span data-tina-field={tinaField(item, "label")}>{item?.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Right Side: CTA Button */}
              <div className="hidden lg:flex flex-1 justify-end">
                {header.cta?.label && (
                  <Link
                    href={header.cta.href || ""}
                    className="inline-flex items-center justify-center rounded-md border border-transparent bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90"
                  >
                    <span data-tina-field={tinaField(header.cta, "label")}>{header.cta.label}</span>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Navigation */}
          {menuState && (
            <div className="lg:hidden border-t">
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-center">
                {header.nav?.map((item: any, index: number) => (
                  <Link
                    key={index}
                    href={item?.href || ""}
                    className="text-muted-foreground hover:text-accent-foreground block px-3 py-2 rounded-md text-base font-medium"
                  >
                    <span data-tina-field={tinaField(item, "label")}>{item?.label}</span>
                  </Link>
                ))}
                {header.cta?.label && (
                   <div className="mt-4 px-3">
                     <Link
                       href={header.cta.href || ""}
                       className="block w-full text-center rounded-md bg-primary px-4 py-3 text-base font-medium text-primary-foreground shadow-sm hover:bg-primary/90"
                     >
                       <span data-tina-field={tinaField(header.cta, "label")}>{header.cta.label}</span>
                     </Link>
                   </div>
                )}
              </div>
            </div>
          )}
        </nav>
      </header>
    );
  }

  // Design 3: Floating / Pill shape header
  return (
    <header data-tina-field={tinaField(data)} className="pt-6 pb-4 px-4 sm:px-6 z-20 relative">
      <nav
        data-state={menuState && "active"}
        style={customStyles}
        className="mx-auto max-w-5xl rounded-full bg-foreground/5 shadow-md backdrop-blur-md border border-foreground/10 px-6 py-3 transition-all duration-300"
      >
        <div className="flex items-center justify-between">
          <Link
            href="/"
            aria-label="home"
            className="flex items-center space-x-2"
          >
            <LogoMark header={header} />
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <ul className="flex items-center space-x-6">
              {header.nav?.map((item: any, index: number) => (
                <li key={index}>
                  <Link
                    href={item?.href || ""}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <span data-tina-field={tinaField(item, "label")}>{item?.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            {header.cta?.label && (
              <Link
                href={header.cta.href || ""}
                className="bg-foreground text-background px-4 py-1.5 rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <span data-tina-field={tinaField(header.cta, "label")}>{header.cta.label}</span>
              </Link>
            )}
          </div>

          <button
            onClick={() => setMenuState(!menuState)}
            className="block text-foreground md:hidden p-1"
          >
            {menuState ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuState && (
          <div className="md:hidden mt-4 pt-4 border-t border-foreground/10 pb-2">
            <ul className="flex flex-col space-y-4">
              {header.nav?.map((item: any, index: number) => (
                <li key={index}>
                  <Link
                    href={item?.href || ""}
                    className="block text-center text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    <span data-tina-field={tinaField(item, "label")}>{item?.label}</span>
                  </Link>
                </li>
              ))}
              {header.cta?.label && (
                <li className="pt-2">
                  <Link
                    href={header.cta.href || ""}
                    className="block text-center bg-foreground text-background px-4 py-2 rounded-full text-sm font-medium"
                  >
                    <span data-tina-field={tinaField(header.cta, "label")}>{header.cta.label}</span>
                  </Link>
                </li>
              )}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export const headerBlockSchema: Template = {
  name: "header",
  label: "Header",
  ui: {
    previewSrc: "/blocks/header.png",
    defaultItem: {
      design: "design1",
      name: "Tina Starter",
      color: "default",
      icon: {
        name: "Tina",
        color: "orange",
        style: "float",
      },
      nav: [
        { href: "/", label: "Home" },
        { href: "/about", label: "About" },
        { href: "/features", label: "Features" },
      ],
      cta: {
        label: "Get Started",
        href: "/signup",
      },
      isSticky: true,
    },
  },
  fields: [
    {
      type: "boolean",
      label: "Sticky Header",
      name: "isSticky",
      description: "Stick the header to the top of the page when scrolling.",
    },
    {
      type: "string",
      label: "Design Options",
      name: "design",
      options: [
        { label: "Design 1 - Standard Top Bar", value: "design1" },
        { label: "Design 2 - Centered Layout", value: "design2" },
        { label: "Design 3 - Floating Pill Shape", value: "design3" },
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
    sectionBlockSchemaField as any,
    textColorBlockSchemaField as any,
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
};
