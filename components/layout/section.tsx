import React, { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface SectionProps extends React.HTMLProps<HTMLElement> {
  background?: string;
  textColor?: string;
  children: ReactNode;
}

export const Section: React.FC<SectionProps> = ({ className, children, background, textColor, style, ...props }) => {
  // Graceful fallback: If it looks like a hex/rgb color from the picker, use inline styles.
  // Otherwise, if it's an old Tailwind class like 'bg-white', use class names.
  const isBgColor = background?.startsWith('#') || background?.startsWith('rgb') || background?.startsWith('hsl');
  const bgClass = isBgColor ? '' : (background || "bg-default");
  
  const isTextColor = textColor?.startsWith('#') || textColor?.startsWith('rgb') || textColor?.startsWith('hsl');
  const textClass = isTextColor ? '' : (textColor || "");

  return (
    <div 
      className={cn(bgClass, textClass)}
      style={{
        ...style,
        ...(isBgColor && background ? { backgroundColor: background } : {}),
        ...(isTextColor && textColor ? { color: textColor } : {})
      }}
    >
      <section
        className={cn("mx-auto", className)}
        {...props}
      >
        {children}
      </section>
    </div>
  );
};

export const sectionBlockSchemaField = {
  type: "string",
  label: "Background Color",
  name: "background",
  ui: {
    component: "color",
    colorFormat: "hex",
  },
};

export const textColorBlockSchemaField = {
  type: "string",
  label: "Text Color",
  name: "textColor",
  ui: {
    component: "color",
    colorFormat: "hex",
  },
};