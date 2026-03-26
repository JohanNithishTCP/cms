import { NextRequest, NextResponse } from 'next/server';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

export async function POST(req: NextRequest) {
  const { slug, name } = await req.json();

  if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
    return NextResponse.json({ error: 'Invalid slug' }, { status: 400 });
  }

  const root = join(process.cwd(), 'content', 'projects', slug);

  // Create folder if needed
  mkdirSync(root, { recursive: true });

  // ── home.mdx ───────────────────────────────────────────────────────────────
  const homePath = join(root, 'home.mdx');
  if (!existsSync(homePath)) {
    const displayName = name || slug.replace(/-/g, ' ').replace(/\b\w/g, (c: string) => c.toUpperCase());
    const homeContent = `---
blocks:
  - isSticky: true
    design: design1
    logoType: icon
    icon:
      name: Tina
      color: orange
      style: float
    name: ${displayName}
    color: default
    nav:
      - href: /
        label: Home
    _template: header
  - background: ''
    headline: 'Welcome to ${displayName}'
    tagline: 'Start building your page.'
    actions:
      - label: Get Started
        type: button
        link: /
    _template: hero
  - design: design1
    logoType: icon
    logoText: ${displayName}
    logoIcon:
      name: Tina
      color: orange
      style: float
    text: 'Built with TinaCMS and Next.js.'
    linkGroups: []
    social: []
    bottomLinks: []
    _template: footer
---
`;
    writeFileSync(homePath, homeContent, 'utf8');
  }

  // ── global/index.json ──────────────────────────────────────────────────────
  const globalDir = join(root, 'global');
  mkdirSync(globalDir, { recursive: true });

  const globalPath = join(globalDir, 'index.json');
  if (!existsSync(globalPath)) {
    const displayName = name || slug.replace(/-/g, ' ').replace(/\b\w/g, (c: string) => c.toUpperCase());
    const globalContent = {
      header: {
        icon: { name: 'Tina', color: 'orange', style: 'float' },
        name: displayName,
        color: 'default',
        nav: [{ href: '/', label: 'Home' }],
      },
      footer: { text: `Built with TinaCMS and Next.js.`, social: [] },
      theme: { color: 'blue', font: 'sans', darkMode: 'system' },
    };
    writeFileSync(globalPath, JSON.stringify(globalContent, null, 2), 'utf8');
  }

  return NextResponse.json({ ok: true });
}
