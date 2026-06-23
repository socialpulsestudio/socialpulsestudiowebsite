"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionSubheading } from "@/components/ui/SectionSubheading";
import { Lightbulb, Code, Rocket, BarChart2, Palette, LucideIcon } from "lucide-react";

const steps = [
  {
    icon: Lightbulb,
    title: "Discovery & Deep Research",
    description: "Audit your business, market, competitors, and existing tech.",
    iconBg: "bg-gray-900",
    iconBorder: "border-gray-700",
    iconColor: "text-white",
    iconHoverBg: "group-hover:bg-black",
    numColor: "text-black",
    numBg: "bg-gray-800",
    numBorder: "border-gray-600",
  },
  {
    icon: BarChart2,
    title: "Strategy & Roadmap",
    description: "Prioritised digital roadmap with KPIs, milestones, and ROI projection.",
    iconBg: "bg-gray-900",
    iconBorder: "border-gray-700",
    iconColor: "text-white",
    iconHoverBg: "group-hover:bg-black",
    numColor: "text-black",
    numBg: "bg-gray-800",
    numBorder: "border-gray-600",
  },
  {
    icon: Palette,
    title: "Design & Experience",
    description: "High-conversion UI/UX, brand identity, and creative assets.",
    iconBg: "bg-gray-900",
    iconBorder: "border-gray-700",
    iconColor: "text-white",
    iconHoverBg: "group-hover:bg-black",
    numColor: "text-black",
    numBg: "bg-gray-800",
    numBorder: "border-gray-600",
  },
  {
    icon: Code,
    title: "Engineering & Development",
    description: "Secure, scalable, enterprise-grade engineering.",
    iconBg: "bg-gray-900",
    iconBorder: "border-gray-700",
    iconColor: "text-white",
    iconHoverBg: "group-hover:bg-black",
    numColor: "text-black",
    numBg: "bg-gray-800",
    numBorder: "border-gray-600",
  },
  {
    icon: Rocket,
    title: "Launch, Growth & Optimisation",
    description: "Performance marketing, A/B testing, and continuous optimisation.",
    iconBg: "bg-gray-900",
    iconBorder: "border-gray-700",
    iconColor: "text-white",
    iconHoverBg: "group-hover:bg-black",
    numColor: "text-black",
    numBg: "bg-gray-800",
    numBorder: "border-gray-600",
  },
];

const ArrowConnector = ({ delay }: { delay: number }) => (
  <>
    <style>{`
      @keyframes flowRight {
        0% { left: -100%; opacity: 0; }
        20% { opacity: 1; }
        80% { opacity: 1; }
        100% { left: 100%; opacity: 0; }
      }
      @keyframes flowDown {
        0% { top: -100%; opacity: 0; }
        20% { opacity: 1; }
        80% { opacity: 1; }
        100% { top: 100%; opacity: 0; }
      }
      @keyframes arrowPulseH {
        0%, 30% { border-left-color: #e5e7eb; }
        55%, 75% { border-left-color: #4F46E5; }
        100% { border-left-color: #e5e7eb; }
      }
      @keyframes arrowPulseV {
        0%, 30% { border-top-color: #e5e7eb; }
        55%, 75% { border-top-color: #4F46E5; }
        100% { border-top-color: #e5e7eb; }
      }
    `}</style>

    {/* Desktop: horizontal arrow */}
    <div className="hidden md:flex items-center justify-center">
      <div className="flex items-center w-8">
        <div className="relative h-0.5 flex-1 bg-gray-200 overflow-hidden rounded-sm">
          <div
            className="absolute top-0 left-0 w-full h-full"
            style={{
              background: "linear-gradient(90deg, transparent, #818CF8, #4F46E5)",
              animation: `flowRight 2s ease-in-out infinite`,
              animationDelay: `${delay}s`,
            }}
          />
        </div>
        <div
          className="w-0 h-0 flex-shrink-0"
          style={{
            borderTop: "5px solid transparent",
            borderBottom: "5px solid transparent",
            borderLeft: "7px solid #e5e7eb",
            animation: `arrowPulseH 2s ease-in-out infinite`,
            animationDelay: `${delay}s`,
          }}
        />
      </div>
    </div>

    {/* Mobile: vertical arrow */}
    <div className="flex md:hidden items-center justify-center h-8">
      <div className="flex flex-col items-center h-8">
        <div className="relative w-0.5 flex-1 bg-gray-200 overflow-hidden rounded-sm">
          <div
            className="absolute left-0 top-0 w-full h-full"
            style={{
              background: "linear-gradient(180deg, transparent, #818CF8, #4F46E5)",
              animation: `flowDown 2s ease-in-out infinite`,
              animationDelay: `${delay}s`,
            }}
          />
        </div>
        <div
          className="w-0 h-0 flex-shrink-0"
          style={{
            borderLeft: "5px solid transparent",
            borderRight: "5px solid transparent",
            borderTop: "7px solid #e5e7eb",
            animation: `arrowPulseV 2s ease-in-out infinite`,
            animationDelay: `${delay}s`,
          }}
        />
      </div>
    </div>
  </>
);

export default function OurProcess() {
  return (
    <section
      className="py-10"
      style={{
        backgroundImage: `radial-gradient(rgba(0,0,0,0.1) 1.5px, transparent 1px)`,
        backgroundSize: "30px 30px",
      }}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionSubheading text="How We Work" animated />
          <h2 className="font-montserrat text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">
            A Process Built for Results, Not Just Deliverables
          </h2>
          <p className="font-inter text-gray-600 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
            Every engagement follows our proven 5-stage framework — designed to ship outcomes that move business metrics.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_32px_1fr_32px_1fr_32px_1fr_32px_1fr] items-stretch gap-0">
          {steps.map((step, idx) => {
            const Icon: LucideIcon = step.icon;
            return (
              <React.Fragment key={idx}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="group bg-white border-2 border-gray-100 rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:border-gray-200"
                >
                  {/* Icon */}
                  <div className={`relative w-16 h-16 rounded-2xl ${step.iconBg} border-2 ${step.iconBorder} flex items-center justify-center mb-4 flex-shrink-0 transition-all duration-200 ${step.iconHoverBg} group-hover:border-transparent`}>
                    <Icon className={`w-8 h-8 ${step.iconColor} transition-colors duration-200 group-hover:text-white`} />
                    <span className={`absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border-2 ${step.numBorder} text-[10px] font-bold ${step.numColor} flex items-center justify-center shadow-sm`}>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Title */}
                 <p className="text-base font-extrabold text-gray-900 leading-snug mb-2 flex-shrink-0">
                    {step.title}
                  </p>

                  {/* Description */}
                <p className="text-sm font-medium text-gray-500 leading-relaxed flex-1">
                    {step.description}
                  </p>
                </motion.div>

                {/* Arrow */}
                {idx < steps.length - 1 && (
                  <ArrowConnector delay={idx * 0.3} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}