"use client";
import React from "react";
import Link from "next/link";
import { Icon } from "../../icon";
import { useLayout } from "../layout-context";

export const Footer = () => {
  const { globalSettings } = useLayout();
  const { header, footer } = globalSettings!;

  return (
    <footer className="border-t bg-background/50 backdrop-blur-3xl py-12 dark:bg-transparent">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-xs">
            <Link href="/" aria-label="home" className="flex items-center space-x-2">
              <Icon
                parentColor={header!.color!}
                data={{
                   ...header!.icon,
                   size: 'large'
                }}
              />
              <span className="text-xl font-bold tracking-tight">{header?.name}</span>
            </Link>
            <p className="mt-4 text-muted-foreground text-sm leading-relaxed">
              {footer?.text || "Building the next generation of content-driven applications with TinaCMS and Next.js."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-12 sm:gap-24">
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider">Navigation</h4>
              <ul className="mt-4 space-y-2">
                {header?.nav?.map((item, index) => (
                  <li key={index}>
                    <Link href={item!.href!} className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                      {item?.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider">Social</h4>
              <div className="mt-4 flex gap-4">
                {footer?.social?.map((link, index) => (
                  <Link key={index} href={link!.url!} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <Icon data={{ ...link!.icon, size: 'small' }} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground text-xs">
           <span>© {new Date().getFullYear()} {header?.name}. All rights reserved.</span>
           <div className="flex gap-6">
             <Link href="#" className="hover:text-foreground">Privacy Policy</Link>
             <Link href="#" className="hover:text-foreground">Terms of Service</Link>
           </div>
        </div>
      </div>
    </footer>
  );
}
