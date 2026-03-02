import React from "react";
import { SectionSubheading } from "@/components/ui/SectionSubheading";
import { CheckCircle2, Award, Users, TrendingUp, Layers } from "lucide-react";

const reasons = [
  {
    icon: <Layers className="w-6 h-6 text-indigo-600" />,
    title: "500+ Projects Delivered",
    description: "Proven track record across diverse industries.",
  },
  {
    icon: <Users className="w-6 h-6 text-indigo-600" />,
    title: "120+ Satisfied Clients",
    description: "Building long-term partnerships that last.",
  },
  {
    icon: <Award className="w-6 h-6 text-indigo-600" />,
    title: "95% Client Retention",
    description: "Our clients stay because we deliver results.",
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-indigo-600" />,
    title: "Data-Driven Strategy",
    description: "Decisions backed by analytics, not guesswork.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-900/20 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-purple-900/20 blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-8">
            <SectionSubheading
              text="Why Choose Us"
              className="text-indigo-400"
              animated
            />
            <h2 className="font-montserrat text-4xl lg:text-5xl font-bold leading-tight">
              Partner with a Team That{" "}
              <span className="text-indigo-400">Delivers Results</span>
            </h2>
            <p className="font-inter text-gray-400 text-lg leading-relaxed">
              We don't just build websites or run ads. We build digital
              ecosystems designed for scalable growth.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mt-8">
              {reasons.map((reason, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 p-6 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="mb-4 bg-indigo-500/20 w-12 h-12 rounded-lg flex items-center justify-center">
                    {reason.icon}
                  </div>
                  <h3 className="font-bold text-xl mb-2 font-montserrat">
                    {reason.title}
                  </h3>
                  <p className="text-gray-400 text-sm font-inter">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block h-full min-h-[500px]">
            {/* Abstract visual representation instead of generic image */}
            <div className="grid grid-cols-2 gap-4 h-full">
              <div className="space-y-4 pt-12">
                <div className="bg-white/5 h-40 rounded-2xl w-full"></div>
                <div className="bg-indigo-600 h-64 rounded-2xl w-full opacity-80"></div>
              </div>
              <div className="space-y-4">
                <div className="bg-purple-600 h-56 rounded-2xl w-full opacity-80"></div>
                <div className="bg-white/5 h-48 rounded-2xl w-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
