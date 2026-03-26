import { tinaField } from "tinacms/dist/react";
import { Page, PageBlocks } from "../../tina/__generated__/types";
import { Hero } from "./hero";
import { Content } from "./content";
import { Features } from "./features";
import { Testimonial } from "./testimonial";
import { Video } from "./video";
import { Callout } from "./callout";
import { Stats } from "./stats";
import { CallToAction } from "./call-to-action";
import { SwiperBlock } from "./swiper";
import { Header } from "./header";
import { Footer } from "./footer";

export const Blocks = (props: Omit<Page, "id" | "_sys" | "_values">) => {
  if (!props.blocks) return null;
  return (
    <>
      {props.blocks.map(function (block, i) {
        if (!block) return null;
        const isHeaderSticky = block.__typename === "PageBlocksHeader" && (block as any).isSticky;
        return (
          <div 
            key={i} 
            data-tina-field={tinaField(block)}
            className={isHeaderSticky ? "sticky top-0 z-50 w-full" : ""}
          >
            <Block {...block} />
          </div>
        );
      })}
    </>
  );
};

const Block = (block: PageBlocks) => {
  switch (block.__typename) {
    case "PageBlocksVideo":
      return <Video data={block} />;
    case "PageBlocksHero":
      return <Hero data={block} />;
    case "PageBlocksCallout":
      return <Callout data={block} />;
    case "PageBlocksStats":
      return <Stats data={block} />;
    case "PageBlocksContent":
      return <Content data={block} />;
    case "PageBlocksFeatures":
      return <Features data={block} />;
    case "PageBlocksTestimonial":
      return <Testimonial data={block} />;
    case "PageBlocksCta":
      return <CallToAction data={block} />;
    case "PageBlocksSwiper":
      return <SwiperBlock data={block as any} />;
    case "PageBlocksHeader":
      return <Header data={block as any} />;
    case "PageBlocksFooter":
      return <Footer data={block as any} />;
    default:
      return null;
  }
};
