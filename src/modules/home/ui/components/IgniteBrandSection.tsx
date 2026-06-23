"use client";

import { ArrowUpRight, Sparkles, Cpu, Megaphone, Search } from "lucide-react";
import Link from "next/link";

import { caseStudies } from "@/constants/case-studies";

interface ServiceCard {
  id: string | number;
  title: string;
  description: string;
  href: string;
  image: string;
  icon: string;
}

const iconMap: { [key: string]: any } = {
  Sparkles: Sparkles,
  Cpu: Cpu,
  Megaphone: Megaphone,
  Search: Search,
};

const services: ServiceCard[] = caseStudies.slice(0, 4).map((cs) => ({
  id: cs.id,
  title: cs.title,
  description: cs.description,
  href: `/casestudies/${cs.id}`,
  image: cs.image,
  icon: cs.icon,
}));

const IgniteBrandSection = () => {
  return (
    <section className="w-full py-24 px-4">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-4xl lg:text-[40px] font-bold font-montserrat text-gray-900 mb-2">
            Ignite Your Brand.
          </h2>
          <p className="text-4xl md:text-4xl lg:text-[40px] font-bold font-montserrat">
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#6366F1] to-[#4F46E5] bg-clip-text text-transparent">
              Inspire Your Audience
            </span>
            <span className="text-gray-900">.</span>
          </p>
        </div>

        {/* Services Grid */}
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
   {services.map((service) => (
  <Link
    key={service.id}
    href={service.href}
    className="group relative rounded-2xl border border-gray-100 bg-white overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-indigo-100 flex flex-col"
  >
    {/* Image Top */}
    <div className="relative h-48 w-full overflow-hidden bg-gray-50">
      <div
        className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
        style={{
          backgroundImage: `url(${service.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Light overlay */}
      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all duration-300" />

      {/* Arrow button top right */}
      <div className="absolute top-4 right-4">
        <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-700">
          <ArrowUpRight className="w-4 h-4 text-white" />
        </div>
      </div>
    </div>

    {/* Content Bottom */}
    <div className="p-6 flex flex-col gap-2 flex-1">
      <h3 className="text-base font-bold font-montserrat text-gray-900 leading-tight">
        {service.title}
      </h3>
      <p className="text-sm text-gray-500 font-inter leading-relaxed">
        {service.description}
      </p>
    </div>
  </Link>
))}
        </div>
      </div>
    </section>
  );
};

export default IgniteBrandSection;
