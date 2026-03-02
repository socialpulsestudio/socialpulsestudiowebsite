export interface CaseStudy {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  category: string;
  image: string;
  challenges: string[];
  results: string[];
  technologies: string[];
}

export const  caseStudies: CaseStudy[] = [
  {
    id: "brand-solution",
    title: "Brand Solution",
    category: "Branding",
    description:
      "Developing holistic consumer experiences and strategies for unique partner objectives.",
    fullDescription:
      "Our Brand Solution approach focuses on creating a cohesive and compelling narrative for your business. We dive deep into market research, audience psychology, and competitive landscapes to build a brand that resonates and lasts.",
    image: "/image/brand-case-study.png",
    challenges: [
      "Fragmented brand identity across multiple platforms",
      "Low consumer trust and recognition",
      "Misalignment between brand values and customer perception",
    ],
    results: [
      "150% increase in brand recall",
      "Unified visual identity across all digital and physical touchpoints",
      "Significant improvement in NPS (Net Promoter Score)",
    ],
    technologies: [
      "Market Analysis",
      "Visual Identity Design",
      "Brand Strategy",
      "Consumer Psychology",
    ],
  },
  {
    id: "tech-solution",
    title: "Tech Solution",
    category: "Technology",
    description:
      "Customized software engineering and automation platforms designed to scale your operations.",
    fullDescription:
      "We build robust, scalable technical architectures that solve complex business problems. From custom ERP systems to high-performance web applications, our tech solutions are engineered for growth.",
    image: "/image/tech-case-study.png",
    challenges: [
      "Outdated legacy systems slowing down operations",
      "Scalability issues during peak traffic",
      "Inefficient manual workflows",
    ],
    results: [
      "40% reduction in operational costs through automation",
      "Zero downtime during high-traffic events",
      "Seamless integration with third-party SaaS platforms",
    ],
    technologies: [
      "React/Next.js",
      "Node.js",
      "AWS Cloud Architecture",
      "PostgreSQL",
    ],
  },
  {
    id: "media-solution",
    title: "Media Solution",
    category: "Marketing",
    description:
      "Strategic paid marketing and creative campaigns that drive organic growth and engagement.",
    fullDescription:
      "Our Media Solution combines data-driven advertising with creative storytelling. We optimize every penny of your ad spend to ensure maximum Reach, Resonance, and Return on Investment.",
    image: "/image/media-case-study.png",
    challenges: [
      "High Customer Acquisition Cost (CAC)",
      "Low engagement rates on social media content",
      "Ineffective targeting of key demographics",
    ],
    results: [
      "60% decrease in CAC",
      "3x increase in social media engagement",
      "Attributed $2M in new revenue from paid campaigns",
    ],
    technologies: [
      "Google Ads",
      "Meta Ads Manager",
      "TikTok Creative Center",
      "Content Strategy",
    ],
  },
  {
    id: "research-solution",
    title: "Research Solution",
    category: "Insights",
    description:
      "Deep audience and market analysis to identify competitive advantages and consumer insights.",
    fullDescription:
      "Data is the backbone of every successful strategy. Our Research Solution provides the clarity you need to make informed decisions and stay ahead of the competition.",
    image: "/image/research-case-study.png",
    challenges: [
      "Lack of understanding of emerging market trends",
      "Uncertainty about customer pain points",
      "Unknown competitive positioning",
    ],
    results: [
      "Identified 3 untapped market segments",
      "Refined product-market fit based on user feedback",
      "Detailed competitor analysis leading to a unique USP",
    ],
    technologies: [
      "User Interviews",
      "Quantitative Surveys",
      "Competitive Auditing",
      "Data Visualization",
    ],
  },
];
