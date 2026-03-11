import React from "react";

export interface Reason {
  id: string; // Used for the giant watermark number
  title: string;
  description: string;
  titleColorClass: string; // To recreate the colorful titles in the screenshot
}

export interface WhyChooseUsProps {
  titlePrefix?: string;
  titleHighlight?: string;
  titleSuffix?: string;
  reasons?: Reason[];
}

export default function WhyChooseUsSection({
  titlePrefix = "Why Choose Us for",
  titleHighlight = "AI Development and Consulting",
  titleSuffix = "?",
  reasons = [
    {
      id: "1",
      title: "Expertise and Experience",
      description: "Our team of experienced professionals has a deep understanding of the latest technologies and trends in AI development.",
      titleColorClass: "text-amber-600", // Yellow/Gold
    },
    {
      id: "2",
      title: "Customization and Personalization",
      description: "We have the technical expertise, experience, and tools to help you create customized Artificial Intelligence Models for your specific business needs.",
      titleColorClass: "text-cyan-600", // Cyan/Blue
    },
    {
      id: "3",
      title: "Quality of Work",
      description: "AI models built by our team not only meet the expectation of our clients but also matches the highest standards of performance and security.",
      titleColorClass: "text-green-600", // Green
    },
    {
      id: "4",
      title: "Cost-effectiveness",
      description: "We help businesses customize their own Artificial Intelligence Models at reasonable rates so that you can reserve the capital for the expansion.",
      titleColorClass: "text-orange-500", // Orange
    },
    {
      id: "5",
      title: "Customer Support",
      description: "We provide excellent customer support with top-notch AI models to help you ensure that models keep performing well without any errors.",
      titleColorClass: "text-pink-600", // Pink
    },
    {
      id: "6",
      title: "30+ Successful Model Develop",
      description: "Our track record of developing 30+ successful AI models demonstrates our commitment to delivering innovative solutions that drive business growth.",
      titleColorClass: "text-purple-600", // Purple
    },
  ],
}: WhyChooseUsProps) {
  return (
    <section className="w-full py-24 bg-white"
    style={{
        // Using an off-black with 10% opacity for the dots to keep it subtle
        backgroundImage: `radial-gradient(rgba(0, 0, 0, 0.1) 1.5px, transparent 1px)`,
        backgroundSize: "30px 30px",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl font-extrabold font-montserrat text-gray-900 tracking-tight">
            {titlePrefix}{" "}
            <span className="text-blue-600 underline decoration-blue-200 decoration-[4px] underline-offset-12">
              {titleHighlight}
            </span>
            {titleSuffix}
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {reasons.map((reason) => (
            <div
              key={reason.id}
              className="relative overflow-hidden p-8 md:p-10 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-300 group"
            >
              {/* Giant Watermark Number */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 select-none pointer-events-none z-0">
                <span className="text-[8rem] md:text-[10rem] font-black font-montserrat text-gray-300/60 group-hover:text-gray-200/50 transition-colors duration-300">
                  {reason.id}
                </span>
              </div>

              {/* Card Content */}
              <div className="relative z-10 max-w-[85%]">
                <h3 className={`text-xl md:text-2xl font-bold font-montserrat mb-4 ${reason.titleColorClass}`}>
                  {reason.title}
                </h3>
                <p className="text-gray-600 font-inter leading-relaxed text-base md:text-lg">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
