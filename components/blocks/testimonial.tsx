import React from "react";
import type { Template } from "tinacms";
import { PageBlocksTestimonial, PageBlocksTestimonialTestimonials } from "../../tina/__generated__/types";
import { Section } from "../layout/section";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Card, CardContent } from "../ui/card";
import { tinaField } from "tinacms/dist/react";
import { sectionBlockSchemaField, textColorBlockSchemaField } from '../layout/section';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export const Testimonial = ({ data }: { data: any }) => {
  const isSwiper = data.isSwiper;

  return (
    <Section background={data.background!} textColor={data.textColor} className="mx-auto max-w-[1400px]">
      <div className="text-center mb-8">
        <h2 className="text-title text-3xl font-semibold" data-tina-field={tinaField(data, 'title')}>{data.title}</h2>
        <p className="text-body mt-6" data-tina-field={tinaField(data, 'description')}>{data.description}</p>
      </div>

      {isSwiper ? (
        <div className="mt-8 md:mt-12">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={data.slidesPerViewMobile || 1}
            breakpoints={{
              640: { slidesPerView: data.slidesPerViewTablet || 2 },
              1024: { slidesPerView: data.slidesPerView || 3 },
            }}
            navigation
            pagination={false}
            className="pb-12"
          >
            {data.testimonials?.map((testimonial: any, index: number) => (
              <SwiperSlide key={index} className="h-auto">
                 <TestimonialCard testimonial={testimonial!} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      ) : (
        <div className="mt-8 [column-width:300px] gap-x-6 md:mt-12">
          {data.testimonials?.map((testimonial: any, index: number) => (
            <TestimonialCard key={index} testimonial={testimonial!} />
          ))}
        </div>
      )}
    </Section>
  );
};

const TestimonialCard = ({ testimonial }: { testimonial: PageBlocksTestimonialTestimonials }) => {
  return (
    <Card className="mb-6 break-inside-avoid">
      <CardContent className="grid grid-cols-[auto_1fr] gap-3 pt-6">
        <Avatar className="size-9" data-tina-field={tinaField(testimonial, 'avatar')}>
          {testimonial.avatar && (
            <AvatarImage alt={testimonial.author!} src={testimonial.avatar} loading="lazy" width="120" height="120" />
          )}
          <AvatarFallback>{testimonial.author!.split(" ").map((word) => word[0]).join("")}</AvatarFallback>
        </Avatar>

        <div>
          <h3 className="font-medium" data-tina-field={tinaField(testimonial, 'author')}>{testimonial.author}</h3>

          <span className="text-muted-foreground block text-sm tracking-wide" data-tina-field={tinaField(testimonial, 'role')}>{testimonial.role}</span>

          <blockquote className="mt-3" data-tina-field={tinaField(testimonial, 'quote')}>
            <p className="text-gray-700 dark:text-gray-300">{testimonial.quote}</p>
          </blockquote>
        </div>
      </CardContent>
    </Card>
  );
};

export const testimonialBlockSchema: Template = {
  name: "testimonial",
  label: "Testimonial",
  ui: {
    previewSrc: "/blocks/testimonial.png",
    defaultItem: {
      testimonials: [
        {
          quote:
            "There are only two hard things in Computer Science: cache invalidation and naming things.",
          author: "Phil Karlton",
        },
      ],
    },
  },
  fields: [
    sectionBlockSchemaField as any,
    textColorBlockSchemaField as any,
    {
      type: "string",
      label: "Title",
      name: "title",
    },
    {
      type: "string",
      label: "Description",
      name: "description",
      ui: {
        component: "textarea",
      },
    },
    {
      type: "boolean",
      label: "Use Swiper",
      name: "isSwiper",
    },
    {
      type: "number",
      label: "Slides Per View (Desktop)",
      name: "slidesPerView",
    },
    {
      type: "number",
      label: "Slides Per View (Tablet)",
      name: "slidesPerViewTablet",
    },
    {
      type: "number",
      label: "Slides Per View (Mobile)",
      name: "slidesPerViewMobile",
    },
    {
      type: "object",
      list: true,
      label: "Testimonials",
      name: "testimonials",
      ui: {
        defaultItem: {
          quote: "There are only two hard things in Computer Science: cache invalidation and naming things.",
          author: "Phil Karlton",
        },
        itemProps: (item) => {
          return {
            label: `${item.quote} - ${item.author}`,
          };
        },
      },
      fields: [
        {
          type: "string",
          ui: {
            component: "textarea",
          },
          label: "Quote",
          name: "quote",
        },
        {
          type: "string",
          label: "Author",
          name: "author",
        },
        {
          type: "string",
          label: "Role",
          name: "role",
        },
        {
          type: "image",
          label: "Avatar",
          name: "avatar",
        }
      ],
    },
  ],
};
