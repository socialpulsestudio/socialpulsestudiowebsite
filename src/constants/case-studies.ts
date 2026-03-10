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
  aboutSection?: {
    titlePrefix: string;
    titleHighlight: string;
    leadText: string;
    paragraphs: string[];
  };
}

export const caseStudies: CaseStudy[] = [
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
    aboutSection: {
      titlePrefix: "About",
      titleHighlight: "Brand Solution",
      leadText: "Transforming how businesses connect with their audiences through compelling brand narratives.",
      paragraphs: [
        "In this project, we worked closely with the partner to understand their core values and market position. Our team developed a comprehensive visual identity that resonates across all consumer touchpoints.",
        "Through extensive market research and consumer psychology analysis, we delivered a brand strategy that not only elevated their aesthetic but also significantly improved trust and recognition.",
      ],
    },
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
    aboutSection: {
      titlePrefix: "About",
      titleHighlight: "Tech Solution",
      leadText: "Engineering robust and scalable software architectures to accelerate business growth.",
      paragraphs: [
        "Our technology experts partnered with the client to overhaul their legacy systems, eliminating bottlenecks and optimizing performance. We focused on building a scalable architecture that could handle peak traffic with zero downtime.",
        "By implementing modern frameworks and automated workflows, we delivered a comprehensive technical solution that significantly reduced operational costs and paved the way for future expansion.",
      ],
    },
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
    aboutSection: {
      titlePrefix: "About",
      titleHighlight: "Media Solution",
      leadText: "Driving exceptional organic growth through strategic marketing and data-driven creative campaigns.",
      paragraphs: [
        "We designed a customized media strategy aimed at drastically reducing acquisition costs while maximizing reach and resonance. Our digital marketing team utilized advanced targeting to engage key demographics effectively.",
        "By combining creative storytelling with rigorous optimization across Google and Meta Ads platforms, the resulting campaigns generated incredible improvements in engagement and delivered substantial new revenue.",
      ],
    },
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
    aboutSection: {
      titlePrefix: "About",
      titleHighlight: "Research Solution",
      leadText: "Leveraging deep market insights to uncover competitive advantages and guide strategic decisions.",
      paragraphs: [
        "Our research analysts dove deep into audience data to uncover hidden opportunities and clarify the competitive landscape. We identified untapped market segments through quantitative surveys and thorough qualitative user interviews.",
        "The actionable insights we delivered allowed the client to refine their product-market fit and establish a unique, clear positioning within their industry, forming the foundation for sustained success.",
      ],
    },
  },
];
