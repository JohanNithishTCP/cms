'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import type { Template } from 'tinacms';
import { tinaField } from 'tinacms/dist/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Hero, heroBlockSchema } from './hero';
import { Content, contentBlockSchema } from './content';
import { Video, videoBlockSchema } from './video';
import { Features, featureBlockSchema } from './features';
import { Testimonial, testimonialBlockSchema } from './testimonial';
import { PageBlocksSwiper } from '@/tina/__generated__/types';
import { Section, sectionBlockSchemaField, textColorBlockSchemaField } from '../layout/section';

export const SwiperBlock = ({ data }: { data: any }) => {
  const slidesPerView = data.slidesPerView || 1;
  const slidesPerViewMobile = data.slidesPerViewMobile || 1;
  const slidesPerViewTablet = data.slidesPerViewTablet || Math.min(slidesPerView, 2);

  const prevRef = React.useRef<HTMLButtonElement>(null);
  const nextRef = React.useRef<HTMLButtonElement>(null);

  return (
    <Section background={data.background!} textColor={data.textColor} className="p-0! max-w-none! relative">
      {/* Custom Navigation Buttons */}
      {data.navigation && (
        <>
          <button
            ref={prevRef}
            className="swiper-custom-prev absolute left-4 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-11 h-11 rounded-full bg-white border border-black/8 shadow-md hover:bg-gray-900 hover:text-white transition-all duration-200 group"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5 text-gray-800 group-hover:text-white transition-colors" />
          </button>
          <button
            ref={nextRef}
            className="swiper-custom-next absolute right-4 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-11 h-11 rounded-full bg-white border border-black/8 shadow-md hover:bg-gray-900 hover:text-white transition-all duration-200 group"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5 text-gray-800 group-hover:text-white transition-colors" />
          </button>
        </>
      )}

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={slidesPerViewMobile}
        breakpoints={{
          640: { slidesPerView: slidesPerViewTablet },
          1024: { slidesPerView: slidesPerView },
        }}
        navigation={data.navigation ? {
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        } : false}
        onBeforeInit={(swiper) => {
          if (data.navigation && swiper.params.navigation && typeof swiper.params.navigation !== 'boolean') {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }
        }}
        pagination={false}
        autoplay={data.autoplay ? { delay: 3000 } : false}
        loop={!!data.loop}
        className="w-full h-full"
      >
        {data.slides?.map((slide: any, index: number) => (
          <SwiperSlide key={index}>
             <SlideContent slide={slide} />
          </SwiperSlide>
        ))}
      </Swiper>
    </Section>
  );
};

const SlideContent = ({ slide }: { slide: any }) => {
  const slideType = slide.__typename;
  switch (slideType) {
    case 'PageBlocksSwiperSlidesHero':
      return <Hero data={slide} />;
    case 'PageBlocksSwiperSlidesContent':
      return <Content data={slide} />;
    case 'PageBlocksSwiperSlidesVideo':
      return <Video data={slide} />;
    case 'PageBlocksSwiperSlidesFeatures':
       return <Features data={slide} />;
    case 'PageBlocksSwiperSlidesTestimonial':
       return <Testimonial data={slide} />;
    default:
      return null;
  }
};

export const swiperBlockSchema: Template = {
  name: 'swiper',
  label: 'Swiper',
  ui: {
    previewSrc: '/blocks/swiper.png',
    defaultItem: {
      navigation: true,
      autoplay: true,
      loop: true,
      slidesPerView: 1,
      slidesPerViewTablet: 1,
      slidesPerViewMobile: 1,
      slides: [
        {
          _template: 'hero',
          headline: 'Welcome to Our Platform',
          tagline: 'Build amazing content-driven websites with TinaCMS',
          actions: [
            {
              label: 'Get Started',
              type: 'button',
              link: '/',
              icon: { name: 'Tina', color: 'orange', style: 'float' },
            },
            {
              label: 'Learn More',
              type: 'link',
              link: '/about',
              icon: { name: 'Tina', color: 'white', style: 'float' },
            },
          ],
        },
        {
          _template: 'hero',
          headline: 'Powerful Visual Editing',
          tagline: 'Edit your content directly on the page with live preview',
          actions: [
            {
              label: 'Try It Now',
              type: 'button',
              link: '/',
              icon: { name: 'Tina', color: 'orange', style: 'float' },
            },
          ],
        },
        {
          _template: 'hero',
          headline: 'Deploy Anywhere',
          tagline: 'Works seamlessly with Vercel, Netlify, and more',
          actions: [
            {
              label: 'View Docs',
              type: 'button',
              link: '/',
              icon: { name: 'Tina', color: 'orange', style: 'float' },
            },
          ],
        },
      ],
    },
  },
  fields: [
    sectionBlockSchemaField as any,
    textColorBlockSchemaField as any,
    {
      type: 'boolean',
      label: 'Navigation Arrows',
      name: 'navigation',
    },
    // {
    //   type: 'boolean',
    //   label: 'Pagination Dots',
    //   name: 'pagination',
    // },
    {
      type: 'boolean',
      label: 'Autoplay',
      name: 'autoplay',
    },
    {
      type: 'boolean',
      label: 'Loop',
      name: 'loop',
    },
    {
      type: 'number',
      label: 'Slides Per View (Desktop)',
      name: 'slidesPerView',
    },
    {
      type: 'number',
      label: 'Slides Per View (Tablet)',
      name: 'slidesPerViewTablet',
    },
    {
      type: 'number',
      label: 'Slides Per View (Mobile)',
      name: 'slidesPerViewMobile',
    },
    {
      type: 'object',
      list: true,
      name: 'slides',
      label: 'Slides',
      templates: [
        heroBlockSchema,
        contentBlockSchema,
        videoBlockSchema,
        featureBlockSchema,
        testimonialBlockSchema,
      ],
    },
  ],
};
