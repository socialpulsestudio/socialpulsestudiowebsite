import ScrollVelocity from "@/components/ScrollVelocity";
import React from "react";

// Replace these with your actual logo imports or URLs
const dummyLogos = {
  react: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
  next: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg",
  google:
    "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  microsoft:
    "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
  amazon:
    "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
  netflix:
    "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
};

const companyList1 = [
  { name: "React", logo: dummyLogos.react },
  { name: "Next.js", logo: dummyLogos.next },
  { name: "Google", logo: dummyLogos.google },
  { name: "Microsoft", logo: dummyLogos.microsoft },
];

const companyList2 = [
  { name: "Amazon", logo: dummyLogos.amazon },
  { name: "Netflix", logo: dummyLogos.netflix },
  { name: "Vercel", logo: dummyLogos.next }, // reusing for demo
  { name: "OpenAI", logo: dummyLogos.react }, // reusing for demo
];

const CompanyItem = ({ name, logo }: { name: string; logo: string }) => {
  return (
    <div className="flex items-center gap-4 mr-16 md:mr-24 group cursor-pointer">
      <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300">
        <img src={logo} alt={name} className="w-full h-full object-contain" />
      </div>
      <span className="text-xl md:text-3xl font-bold text-neutral-500 group-hover:text-black transition-colors duration-300">
        {name}
      </span>
    </div>
  );
};

const Companies = () => {
  return (
    <div className="mt-24 md:mt-32 w-full overflow-hidden">
      <ScrollVelocity
        velocity={30}
        numCopies={4} // Adjust based on how many items you have to ensure no gaps
        className="custom-scroll-text"
        // Pass the JSX Rows
        rows={[
          // ROW 1
          <div className="flex items-center my-4">
            {companyList1.map((company, idx) => (
              <CompanyItem key={idx} {...company} />
            ))}
          </div>,

          // ROW 2
          <div className="flex items-center my-4 md:mt-8">
            {companyList2.map((company, idx) => (
              <CompanyItem key={idx} {...company} />
            ))}
          </div>,
        ]}
      />
    </div>
  );
};

export default Companies;
