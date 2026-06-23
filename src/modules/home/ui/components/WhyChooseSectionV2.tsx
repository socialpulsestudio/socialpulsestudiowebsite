"use client";

import { SectionSubheading } from "@/components/ui/SectionSubheading";
import {
  Building2,
  Settings,
  Star,
  Zap,
  Shield,
  BarChart3,
  Server,
  CheckCircle,
  Monitor,
} from "lucide-react";
import { motion } from "motion/react";

const cards = [
  {
    title: "Business First Thinking",
    description:
      "We speak revenue, not just React. Every decision  from architecture to ad spend made with your business outcome as the filter.",
    icon: Building2,
  },
  {
    title: "Fully Custom  No Templates",
    description:
      "We build what you need. Every solution is architected from scratch around your specific goals, users, and constraints.",
    icon: Settings,
  },
  


  {
    title: "Transparent Pricing, Always",
    description:
      "Detailed SOWs, milestone-based billing, and no surprise invoices. You know exactly what you are paying for, and what you will receive in return.",
    icon: Star,
  },

   {
    title: "Global Team, Local Insight",
    description:
      "We have delivered projects across 10+ countries and industries. We understand cultural nuance, market context, and how to build for global audiences.",
    icon: Zap,
  },



  {
    title: "Speed Without Cutting Corners",
    description:
      "We ship fast using lean sprints and battle-tested processes, without compromising on code quality, security, or performance standards.",
    icon: CheckCircle,
  },


  // {
  //   title: "Enterprise Security",
  //   description:
  //     "Bank-level security with end-to-end encryption and SOC 2 Type II compliance.",
  //   icon: Shield,
  // },
  // {
  //   title: "Real-time Analytics",
  //   description:
  //     "Advanced analytics and insights with real-time dashboards and predictive modeling.",
  //   icon: BarChart3,
  // },
  // {
  //   title: "Cloud Infrastructure",
  //   description:
  //     "Robust cloud infrastructure with auto-scaling, load balancing, and disaster recovery.",
  //   icon: Server,
  // },
  {
    title: "Long-Term Partnership",
    description:
      "Our 95% retention rate speaks for itself. We are not a one-time vendor, we become a long-term extension of your team, invested in your sustained growth.",
    icon: Monitor,
  },
  
];

const WhyChooseSectionV2 = () => {
  return (
    <section className="w-full py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="w-full flex justify-center gap-2 flex-col items-center  ">
          <SectionSubheading  text="WHY SOCIAL PULSE STUDIOS" />
          <h2 className="font-montserrat mt-4 max-w-3xl mx-auto text-3xl md:text-4xl lg:text-[40px] font-bold text-center mb-12 md:mb-16 text-gray-900 leading-tight">
           Built Different. {" "}
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#6366F1] to-[#4F46E5] bg-clip-text text-transparent">
              Proven
            </span>{" "}
            Across Industries.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }} className="bg-white p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col items-center gap-5 transition-all hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] group" > {/* Icon Container */} <div className="w-12 h-12 bg-gradient-to-r from-[#3B82F6] via-[#6366F1] to-[#4F46E5] rounded-xl flex items-center justify-center text-white shadow-lg"> <card.icon size={24} strokeWidth={1.5} /> </div> {/* Text Content */} <div className="space-y-2 text-center"> <h3 className="text-xl font-bold text-gray-900 font-montserrat tracking-tight"> {card.title} </h3> <p className="text-gray-500 font-montserrat leading-[1.1] text-start text-md"> {card.description} </p> </div> {/* Button */} {/* <button className="mt-2 px-6 py-2 rounded-full bg-gradient-to-r from-[#3B82F6] via-[#6366F1] to-[#4F46E5] text-white font-semibold text-xs transition-transform hover:scale-105 active:scale-95 shadow-md"> Learn more </button> */} </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSectionV2;
