import React from "react";
import Image from "next/image";

// Reusable pattern component derived from your provided SVG,
// adjusted for the light theme using "currentColor" for easy styling.
const DecorativePattern = ({ className = "" }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 351 351"
    width="100%"
    height="100%"
    preserveAspectRatio="xMidYMid meet"
    className={`opacity-50 ${className}`}
  >
    <defs>
      <clipPath id="__lottie_element_803">
        <rect width="351" height="351" x="0" y="0"></rect>
      </clipPath>
    </defs>
    <g clipPath="url(#__lottie_element_803)">
      {/* Mapped grid of dots from your original SVG. 
        Simplified for brevity and React compatibility (camelCase).
      */}
      {[
        [2.25, 2.25],
        [2.25, 51.75],
        [2.25, 101.25],
        [2.25, 150.75],
        [2.25, 200.25],
        [2.25, 249.75],
        [2.25, 299.25],
        [2.25, 348.25],
        [51.75, 2.25],
        [51.75, 51.75],
        [51.75, 101.25],
        [51.75, 150.75],
        [51.75, 200.25],
        [51.75, 249.75],
        [51.75, 299.25],
        [51.75, 348.25],
        [101.25, 2.25],
        [101.25, 51.75],
        [101.25, 101.25],
        [101.25, 150.75],
        [101.25, 200.25],
        [101.25, 249.75],
        [101.25, 299.25],
        [101.25, 348.25],
        [150.75, 2.25],
        [150.75, 51.75],
        [150.75, 101.25],
        [150.75, 150.75],
        [150.75, 200.25],
        [150.75, 249.75],
        [150.75, 299.25],
        [150.75, 348.25],
        [200.25, 2.25],
        [200.25, 51.75],
        [200.25, 101.25],
        [200.25, 150.75],
        [200.25, 200.25],
        [200.25, 249.75],
        [200.25, 299.25],
        [200.25, 348.25],
        [249.75, 2.25],
        [249.75, 51.75],
        [249.75, 101.25],
        [249.75, 150.75],
        [249.75, 200.25],
        [249.75, 249.75],
        [249.75, 299.25],
        [249.75, 348.25],
        [299.25, 2.25],
        [299.25, 51.75],
        [299.25, 101.25],
        [299.25, 150.75],
        [299.25, 200.25],
        [299.25, 249.75],
        [299.25, 299.25],
        [299.25, 348.25],
        [348.75, 2.25],
        [348.75, 51.75],
        [348.75, 101.25],
        [348.75, 150.75],
        [348.75, 200.25],
        [348.75, 249.75],
        [348.75, 299.25],
        [348.75, 348.25],
      ].map((pos, i) => (
        <g key={i} transform={`matrix(1,0,0,1,${pos[0]},${pos[1]})`}>
          <path
            fill="currentColor"
            d="M0,-2.25 C1.24,-2.25 2.25,-1.24 2.25,0 C2.25,1.24 1.24,2.25 0,2.25 C-1.24,2.25 -2.25,1.24 -2.25,0 C-2.25,-1.24 -1.24,-2.25 0,-2.25z"
          />
        </g>
      ))}

      {/* Connecting lines converted to use currentColor for styling */}
      <g transform="matrix(1,0,0,1,175.5,175.5)">
        <path
          strokeLinecap="butt"
          strokeLinejoin="miter"
          fillOpacity="0"
          strokeMiterlimit="4"
          stroke="currentColor"
          strokeWidth="2"
          d="M-173.5,-173.25 C-173.5,-173.25 -173.5,-173.08 -173.5,-172.76"
        />
        <path
          strokeLinecap="butt"
          strokeLinejoin="miter"
          fillOpacity="0"
          strokeMiterlimit="4"
          stroke="currentColor"
          strokeWidth="2"
          d="M-124.06,-173.31 C-124.06,-173.31 -123.89,-173.31 -123.57,-173.31"
        />
        <path
          strokeLinecap="butt"
          strokeLinejoin="miter"
          fillOpacity="0"
          strokeMiterlimit="4"
          stroke="currentColor"
          strokeWidth="2"
          d="M-25,-173.5 C-25,-173.5 -24.77,-173.5 -24.34,-173.5"
        />
        <path
          strokeLinecap="butt"
          strokeLinejoin="miter"
          fillOpacity="0"
          strokeMiterlimit="4"
          stroke="currentColor"
          strokeWidth="2"
          d="M-74.25,-74.62 C-74.25,-74.62 -74.25,-74.39 -74.25,-73.97"
        />
        <path
          strokeLinecap="butt"
          strokeLinejoin="miter"
          fillOpacity="0"
          strokeMiterlimit="4"
          stroke="currentColor"
          strokeWidth="2"
          d="M173.12,-173.5 C173.12,-173.5 173.12,-173.27 173.12,-172.84"
        />
        <path
          strokeLinecap="butt"
          strokeLinejoin="miter"
          fillOpacity="0"
          strokeMiterlimit="4"
          stroke="currentColor"
          strokeWidth="2"
          d="M173,-74.5 C173,-74.5 173,-74.33 173,-74.01"
        />
        <path
          strokeLinecap="butt"
          strokeLinejoin="miter"
          fillOpacity="0"
          strokeMiterlimit="4"
          stroke="currentColor"
          strokeWidth="2"
          d="M-25.25,25 C-25.25,25 -25.02,25 -24.59,25"
        />
        <path
          strokeLinecap="butt"
          strokeLinejoin="miter"
          fillOpacity="0"
          strokeMiterlimit="4"
          stroke="currentColor"
          strokeWidth="2"
          d="M173.37,123.5 C173.37,123.5 173.37,123.72 173.37,124.15"
        />
        <path
          strokeLinecap="butt"
          strokeLinejoin="miter"
          fillOpacity="0"
          strokeMiterlimit="4"
          stroke="currentColor"
          strokeWidth="2"
          d="M-25.25,173 C-25.25,173 -25.25,172.83 -25.25,172.51"
        />
        <path
          strokeLinecap="butt"
          strokeLinejoin="miter"
          fillOpacity="0"
          strokeMiterlimit="4"
          stroke="currentColor"
          strokeWidth="2"
          d="M-173.75,123.25 C-173.75,123.25 -173.75,123.41 -173.75,123.74"
        />
        <path
          strokeLinecap="butt"
          strokeLinejoin="miter"
          fillOpacity="0"
          strokeMiterlimit="4"
          stroke="currentColor"
          strokeWidth="2"
          d="M-173.5,24.75 C-173.5,24.75 -173.5,24.92 -173.5,25.23"
        />
      </g>
    </g>
  </svg>
);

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
    <section className="w-full py-24 bg-gray-50 overflow-hidden">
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
              className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center"
            >
              {/* Left Column: Image Area */}
              <div className="relative w-full aspect-1/2 max-w-[320px] mx-auto md:mx-0 flex justify-center items-center group">
                {/* Decorative wireframe/shadow backdrop */}
                <div className="absolute inset-0 bg-white rounded-[40px] shadow-2xl scale-95 opacity-50 translate-y-4 translate-x-4 transition-transform group-hover:translate-x-6 group-hover:translate-y-6" />

                <div className="relative w-full h-full rounded-[40px] overflow-hidden bg-white shadow-xl border border-gray-100 z-10">
                  <Image
                    src={step.imageSrc || "/case-study/process1.png"}
                    alt={step.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>

              {/* Right Column: Text & SVG Pattern */}
              <div className="relative flex flex-col justify-center">
                {/* The SVG Pattern embedded natively - styled light gray */}
                <div className="absolute -top-10 right-0 w-48 h-48 md:w-64 md:h-64 text-gray-200 z-0 pointer-events-none">
                  <DecorativePattern />
                </div>

                <div className="relative z-10">
                  {/* Hollow Outline Step Number */}
                  <span
                    className="block text-6xl md:text-7xl font-black font-montserrat mb-6"
                    style={{
                      WebkitTextStroke: "2px #e5e7eb", // Light theme stroke outline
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
