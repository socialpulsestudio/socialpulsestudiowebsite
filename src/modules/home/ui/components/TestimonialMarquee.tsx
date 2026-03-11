"use client";
import React from 'react';
import { MarqueeRow } from "./MarqueeRow";
import { TestimonialCard } from "./TestimonialCard";

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  avatar: string;
  videoUrl?: string;
}

interface TestimonialMarqueeProps {
  testimonials?: Testimonial[];
}

const defaultTestimonials: Testimonial[] = [
  { name: "Emily Carter", role: "Founder of Blossom", content: "Working with this design team has been a game-changer for our brand. Their creative vision is unmatched.", avatar: "https://i.pravatar.cc/150?u=emily" },
  { name: "Sarah Thompson", role: "CEO of GreenLeaf", content: "The attention to detail and ability to capture our essence perfectly was incredible.", avatar: "https://i.pravatar.cc/150?u=sarah", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-abstract-flowing-teal-and-blue-9118-large.mp4" },
  { name: "Alex Kim", role: "COO of Urban Ventures", content: "The motion designs brought our promotional videos to life. Highly recommended for any scaling startup.", avatar: "https://i.pravatar.cc/150?u=alex" },
  { name: "Rachel Adams", role: "Head of UX at Bright", content: "Our user satisfaction scores increased significantly after the redesign. They truly understand usability.", avatar: "https://i.pravatar.cc/150?u=rachel" },
  { name: "Michael Lee", role: "Director at Apex", content: "Unique flair and striking brand identity. They transformed our ideas into something cohesive.", avatar: "https://i.pravatar.cc/150?u=michael", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-background-1610-large.mp4" },
  { name: "David Reynolds", role: "Marketing Director", content: "The custom illustrations added a unique flair to our marketing materials. Exceptional quality.", avatar: "https://i.pravatar.cc/150?u=david" },
];

const enforceMinItems = (items: Testimonial[], min: number) => {
  if (items.length === 0) return items;
  let result = [...items];
  while (result.length < min) {
    result = [...result, ...items];
  }
  return result;
};

const TestimonialMarquee = ({ testimonials }: TestimonialMarqueeProps) => {
  const displayTestimonials = testimonials && testimonials.length > 0 ? testimonials : defaultTestimonials;
  
  const mid = Math.ceil(displayTestimonials.length / 2);
  const row1 = enforceMinItems(displayTestimonials.slice(0, mid), 6);
  const row2 = enforceMinItems(displayTestimonials.slice(mid), 6);

  return (
    <section className="overflow-hidden">

      <div className="flex flex-col gap-8">
        {/* Row 1: Right to Left (Negative velocity) */}
        {row1.length > 0 && (
          <MarqueeRow baseVelocity={-40}>
            {row1.map((t, i) => <TestimonialCard key={`row1-${i}`} {...t} />)}
          </MarqueeRow>
        )}

        {/* Row 2: Left to Right (Positive velocity) */}
        {row2.length > 0 && (
          <MarqueeRow baseVelocity={40}>
            {row2.map((t, i) => <TestimonialCard key={`row2-${i}`} {...t} />)}
          </MarqueeRow>
        )}
      </div>
    </section>
  );
};

export default TestimonialMarquee;