"use client";
import React from 'react';
import { MarqueeRow } from "./MarqueeRow";
import { TestimonialCard } from "./TestimonialCard";

const TestimonialMarquee = () => {
  const row1 = [
    { name: "Emily Carter", role: "Founder of Blossom", content: "Working with this design team has been a game-changer for our brand. Their creative vision is unmatched.", avatar: "https://i.pravatar.cc/150?u=emily" },
    { name: "Sarah Thompson", role: "CEO of GreenLeaf", content: "The attention to detail and ability to capture our essence perfectly was incredible.", avatar: "https://i.pravatar.cc/150?u=sarah", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-abstract-flowing-teal-and-blue-9118-large.mp4" },
    { name: "Alex Kim", role: "COO of Urban Ventures", content: "The motion designs brought our promotional videos to life. Highly recommended for any scaling startup.", avatar: "https://i.pravatar.cc/150?u=alex" },
  ];

  const row2 = [
    { name: "Rachel Adams", role: "Head of UX at Bright", content: "Our user satisfaction scores increased significantly after the redesign. They truly understand usability.", avatar: "https://i.pravatar.cc/150?u=rachel" },
    { name: "Michael Lee", role: "Director at Apex", content: "Unique flair and striking brand identity. They transformed our ideas into something cohesive.", avatar: "https://i.pravatar.cc/150?u=michael", videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-background-1610-large.mp4" },
    { name: "David Reynolds", role: "Marketing Director", content: "The custom illustrations added a unique flair to our marketing materials. Exceptional quality.", avatar: "https://i.pravatar.cc/150?u=david" },
  ];

  return (
    <section className="overflow-hidden">

      <div className="flex flex-col gap-8">
        {/* Row 1: Right to Left (Negative velocity) */}
        <MarqueeRow baseVelocity={-40}>
          {row1.map((t, i) => <TestimonialCard key={i} {...t} />)}
        </MarqueeRow>

        {/* Row 2: Left to Right (Positive velocity) */}
        <MarqueeRow baseVelocity={40}>
          {row2.map((t, i) => <TestimonialCard key={i} {...t} />)}
        </MarqueeRow>
      </div>
    </section>
  );
};

export default TestimonialMarquee;