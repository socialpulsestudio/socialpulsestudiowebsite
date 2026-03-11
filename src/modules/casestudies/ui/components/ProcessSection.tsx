import React from "react";
import Image from "next/image";

// Abstract process visuals for each step
const ProcessVisual = ({ className = "", index = 0 }: { className?: string; index?: number }) => {
  const visuals = [
    // 0: Search/Discovery abstract
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="45" cy="45" r="30" />
      <path d="M 65 65 L 95 95" strokeWidth="8" />
      <circle cx="45" cy="45" r="15" strokeDasharray="5 5" opacity="0.6" />
    </svg>,
    // 1: Data/Collection abstract
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <ellipse cx="50" cy="25" rx="35" ry="12" />
      <path d="M 15 25 L 15 75 A 35 12 0 0 0 85 75 L 85 25" />
      <path d="M 15 50 A 35 12 0 0 0 85 50" />
      <circle cx="50" cy="90" r="2" fill="currentColor" opacity="0.6" />
      <circle cx="30" cy="90" r="2" fill="currentColor" opacity="0.4" />
      <circle cx="70" cy="90" r="2" fill="currentColor" opacity="0.4" />
    </svg>,
    // 2: Model/Development abstract
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="20" cy="50" r="10" />
      <circle cx="50" cy="20" r="10" />
      <circle cx="50" cy="80" r="10" />
      <circle cx="80" cy="50" r="10" />
      <path d="M 28 44 L 42 26 M 28 56 L 42 74 M 58 26 L 72 44 M 58 74 L 72 56 M 50 30 L 50 70 M 30 50 L 70 50" opacity="0.6" />
    </svg>,
    // 3: Testing/Validation abstract
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M 25 50 L 45 70 L 75 30" />
      <circle cx="50" cy="50" r="45" strokeWidth="4" strokeDasharray="10 15" opacity="0.6" />
    </svg>
  ];
  return visuals[index % visuals.length];
};

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  imageSrc: string;
}

interface ProcessSectionProps {
  titlePrefix?: string;
  titleHighlight?: string;
  titleSuffix?: string;
  subtitle?: string;
  steps?: ProcessStep[];
}

export default function ProcessSection({
  titlePrefix = "",
  titleHighlight = "AI Model Development",
  titleSuffix = " and Consulting Process",
  subtitle = "Effective AI development requires a solid process. Our proven consulting process ensures that we deliver high-quality, customized AI solutions that meet your unique needs and goals",
  steps = [
    {
      number: "01",
      title: "Discovery and Analysis",
      description:
        "We work with you to identify your specific needs and goals, as well as any challenges or limitations that may impact the AI solution.",
      imageSrc: "/case-study/process1.png",
    },
    {
      number: "02",
      title: "Data Collection and Preparation",
      description:
        "We gather and organize relevant data to ensure that the AI solution is accurate and effective.",
      imageSrc: "/case-study/process2.png",
    },
    {
      number: "03",
      title: "Model Development",
      description:
        "Our team designs and builds a custom AI model that addresses your specific needs and goals.",
      imageSrc: "/case-study/process3.png",
    },
    {
      number: "04",
      title: "Testing and Validation",
      description:
        "We thoroughly test and validate the AI model to ensure that it performs as intended and meets your requirements.",
      imageSrc: "/case-study/process3.png",
    },
  ],
}: ProcessSectionProps) {
  if (!steps || steps.length === 0) return null;

  return (
    <section className="w-full py-24 overflow-hidden"
    style={{
        // Using an off-black with 10% opacity for the dots to keep it subtle
        backgroundImage: `radial-gradient(rgba(0, 0, 0, 0.1) 1.5px, transparent 1px)`,
        backgroundSize: "30px 30px",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header Section */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold font-montserrat text-gray-900 tracking-tight mb-6">
            {titlePrefix}{" "}
            <span className="text-blue-600 underline decoration-blue-200 decoration-[4px] underline-offset-12">
              {titleHighlight}
            </span>
            {titleSuffix}
          </h2>
          <p className="text-lg text-gray-600 font-inter leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Process Steps */}
        <div className="space-y-24 md:space-y-32">
          {steps.map((step, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-end"
            >
              {/* Left Column: Image Area */}
              <div className="relative w-full aspect-1/2 max-w-[320px] mx-auto md:mx-0 flex justify-center items-center group">
                {/* Decorative wireframe/shadow backdrop */}

                <div className="relative w-full h-full  overflow-hidden bg-transparent z-10">
                  <Image
                    src={step.imageSrc || "/case-study/process1.png"}
                    alt={step.title}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>

              {/* Right Column: Text & SVG Pattern */}
              <div className="relative flex flex-col justify-center">
                {/* The SVG Pattern embedded natively - styled light gray */}
                <div className="absolute -top-80 right-0 w-48 h-48 md:w-64 md:h-64 text-gray-400 z-0 pointer-events-none opacity-40">
                  <ProcessVisual index={index} className="w-full h-full" />
                </div>

                <div className="relative z-10">
                  {/* Hollow Outline Step Number */}
                  <span
                    className="block text-6xl md:text-7xl font-black font-montserrat mb-6"
                    style={{
                      WebkitTextStroke: "2px #000",
                      color: "transparent",
                    }}
                  >
                    {step.number}
                  </span>

                  <h3 className="text-2xl md:text-3xl font-bold font-montserrat text-gray-900 mb-4">
                    {step.title}
                  </h3>

                  <p className="text-lg text-gray-600 font-inter leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
