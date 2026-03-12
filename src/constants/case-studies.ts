export interface CaseStudy {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  category: string;
  image: string;
  icon: any; // Using any to avoid circular dependency or complex Lucide types in constant file
  challenges: string[];
  results: string[];
  technologies: string[];
  aboutSection?: {
    titlePrefix: string;
    titleHighlight: string;
    leadText: string;
    paragraphs: string[];
  };
  processSection?: {
    titlePrefix?: string;
    titleHighlight?: string;
    titleSuffix?: string;
    subtitle?: string;
    steps?: {
      number: string;
      title: string;
      description: string;
      imageSrc: string;
    }[];
  };
  teamExpertiseSection?: {
    headline: string;
    paragraphs: string[];
  };
  whyChooseUsSection?: {
    titlePrefix?: string;
    titleHighlight?: string;
    titleSuffix?: string;
    reasons?: {
      id: string;
      title: string;
      description: string;
      titleColorClass: string;
    }[];
  };
  businessModelSection?: {
    titleHighlight?: string;
    titleSuffix?: string;
    description?: string;
    models?: {
      id: string;
      title: string;
      titleColorClass: string;
      listItems: string[];
    }[];
  };
  servicesSection?: {
    titlePrefix?: string;
    titleHighlight?: string;
    titleSuffix?: string;
    description?: string;
    services?: {
      id: string;
      title: string;
      colorClass: string;
      iconName: string;
    }[];
  };
  callToActionSection?: {
    title: string;
    description: string;
    buttonText: string;
  };
  industryExperienceSection?: {
    titlePrefix?: string;
    titleHighlight?: string;
    description?: string;
  };
  faqs?: {
    question: string;
    answer: string;
  }[];
  testimonials?: {
    name: string;
    role: string;
    content: string;
    avatar: string;
    videoUrl?: string;
  }[];
}
import { Palette, Code, Megaphone, LineChart } from "lucide-react";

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
    icon: "Sparkles",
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
      leadText:
        "Transforming how businesses connect with their audiences through compelling brand narratives.",
      paragraphs: [
        "In this project, we worked closely with the partner to understand their core values and market position. Our team developed a comprehensive visual identity that resonates across all consumer touchpoints.",
        "Through extensive market research and consumer psychology analysis, we delivered a brand strategy that not only elevated their aesthetic but also significantly improved trust and recognition.",
      ],
    },
    processSection: {
      titlePrefix: "Our",
      titleHighlight: "Brand Solution",
      titleSuffix: " Process",
      subtitle:
        "Effective brand development requires a solid process. Our proven consulting process ensures that we deliver high-quality, customized brand solutions that meet your unique needs and goals",
      steps: [
        {
          number: "01",
          title: "Discovery and Analysis",
          description:
            "We work with you to identify your specific needs and goals, as well as any challenges or limitations that may impact the branding solution.",
          imageSrc: "/case-study/process1.png",
        },
        {
          number: "02",
          title: "Market Research",
          description:
            "We gather and organize relevant market data to ensure that the brand strategy is accurate and effective.",
          imageSrc: "/case-study/process2.png",
        },
        {
          number: "03",
          title: "Identity Design",
          description:
            "Our team designs and builds a custom brand identity that addresses your specific needs and goals.",
          imageSrc: "/case-study/process3.png",
        },
        {
          number: "04",
          title: "Testing and Validation",
          description:
            "We thoroughly test the brand identity across various touchpoints to ensure that it performs as intended and meets your requirements.",
          imageSrc: "/case-study/process3.png",
        },
      ],
    },
    teamExpertiseSection: {
      headline:
        "Create high-quality Brand Experiences with a Highly-experienced Design Team",
      paragraphs: [
        "Our agency has the expertise and experience to deliver high-quality branding solutions that meet your unique needs. Our designs are impactful and efficient, designed to provide quick and reliable brand growth.",
        "We use rigorous testing and validation processes to ensure the effectiveness of our strategies and are committed to continuously improving our solutions.",
      ],
    },
    whyChooseUsSection: {
      titlePrefix: "Why Choose Us for",
      titleHighlight: "Brand Solution",
      titleSuffix: "?",
      reasons: [
        {
          id: "1",
          title: "Expertise and Experience",
          description:
            "Our team of experienced professionals has a deep understanding of the latest trends in branding and design.",
          titleColorClass: "text-amber-600",
        },
        {
          id: "2",
          title: "Customization and Personalization",
          description:
            "We help you create customized Brand Identities for your specific business needs and target demographics.",
          titleColorClass: "text-cyan-600",
        },
        {
          id: "3",
          title: "Quality of Work",
          description:
            "Brand identities built by our team meet the expectation of our clients and match the highest standards of the industry.",
          titleColorClass: "text-green-600",
        },
        {
          id: "4",
          title: "Cost-effectiveness",
          description:
            "We help businesses customize their Brand Strategies at reasonable rates so that you can reserve capital for expansion.",
          titleColorClass: "text-orange-500",
        },
      ],
    },
    businessModelSection: {
      titleHighlight: "Business Model",
      titleSuffix: "for Brand Solutions",
      description:
        "To build a strong brand, you need a team that understands your vision. We offer flexible engagement models to provide the right creative expertise for your business.",
      models: [
        {
          id: "dedicated",
          title: "Dedicated Creative Team",
          titleColorClass: "text-amber-600",
          listItems: [
            "Hire dedicated designers and strategists from our pool of experts.",
            "They will adapt to your brand guidelines and timelines.",
            "Ideal for long-term brand evolution and regular design needs.",
          ],
        },
        {
          id: "fixed",
          title: "Fixed Time & Strategy",
          titleColorClass: "text-blue-600",
          listItems: [
            "We define the branding deliverables and timelines beforehand.",
            "Perfect for specific projects like logo creation or brand guidelines.",
            "Cost-effective approach with clear, predefined milestones.",
          ],
        },
        {
          id: "hybrid",
          title: "Hybrid Engagement",
          titleColorClass: "text-emerald-600",
          listItems: [
            "Outsource limited creative deliverables to us while managing core aspects internally.",
            "Flexible approach for growing brands with specific design needs.",
            "Scalable solution adjusting to your business requirements.",
          ],
        },
      ],
    },
    servicesSection: {
      titlePrefix: "Brand",
      titleHighlight: "Strategy Services",
      description:
        "Our brand strategy services are designed to help businesses build strong, recognizable identities. From visual design to market positioning, we elevate your brand's presence across all channels.",
      services: [
        {
          id: "1",
          title: "Visual Identity",
          colorClass: "text-amber-600",
          iconName: "PenTool",
        },
        {
          id: "2",
          title: "Market Positioning",
          colorClass: "text-emerald-600",
          iconName: "Target",
        },
        {
          id: "3",
          title: "Content Strategy",
          colorClass: "text-sky-600",
          iconName: "FileText",
        },
        {
          id: "4",
          title: "Brand Guidelines",
          colorClass: "text-fuchsia-600",
          iconName: "BookOpen",
        },
        {
          id: "5",
          title: "Logo Design",
          colorClass: "text-orange-600",
          iconName: "Image",
        },
        {
          id: "6",
          title: "Messaging Strategy",
          colorClass: "text-indigo-600",
          iconName: "MessageCircle",
        },
      ],
    },
    callToActionSection: {
      title: "Ready to elevate your Brand?",
      description:
        "Our team of experienced brand strategists can create customized solutions to meet your specific needs and requirements. Contact us today to learn more and start building your brand!",
      buttonText: "Let's Talk",
    },
    industryExperienceSection: {
      titlePrefix: "Our Industry",
      titleHighlight: "Experience",
      description:
        "Our brand consulting services deliver excellence for businesses looking to build a strong identity. We've helped clients globally with custom branding solutions.",
    },
    faqs: [
      {
        question: "How long does a typical branding project take?",
        answer:
          "A comprehensive branding project typically takes 4 to 8 weeks, depending on the scope and complexity of the requirements.",
      },
      {
        question: "Do you provide brand guidelines?",
        answer:
          "Yes, every branding project includes a detailed brand book outlining logo usage, typography, color palettes, and brand voice.",
      },
    ],
    testimonials: [
      {
        name: "John Doe",
        role: "CEO at TechCorp",
        content: "Their brand strategy redefined our entire market presence.",
        avatar: "https://i.pravatar.cc/150?u=john",
        videoUrl:
          "https://assets.mixkit.co/videos/preview/mixkit-abstract-flowing-teal-and-blue-9118-large.mp4",
      },
      {
        name: "Jane Smith",
        role: "CMO at Innovate",
        content:
          "The visual identity they crafted fits perfectly with our target audience.",
        avatar: "https://i.pravatar.cc/150?u=jane",
      },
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
    icon: "Cpu",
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
      leadText:
        "Engineering robust and scalable software architectures to accelerate business growth.",
      paragraphs: [
        "Our technology experts partnered with the client to overhaul their legacy systems, eliminating bottlenecks and optimizing performance. We focused on building a scalable architecture that could handle peak traffic with zero downtime.",
        "By implementing modern frameworks and automated workflows, we delivered a comprehensive technical solution that significantly reduced operational costs and paved the way for future expansion.",
      ],
    },
    processSection: {
      titlePrefix: "Our",
      titleHighlight: "Tech Solution",
      titleSuffix: " Process",
      subtitle:
        "Effective technology development requires a solid process. Our proven consulting process ensures that we deliver high-quality, customized tech solutions that meet your unique needs and goals",
      steps: [
        {
          number: "01",
          title: "Discovery and Architecture Analysis",
          description:
            "We work with you to identify your specific technical needs and goals, assessing current limitations.",
          imageSrc: "/case-study/process1.png",
        },
        {
          number: "02",
          title: "Data and Systems Planning",
          description:
            "We gather necessary requirements and map out the data and infrastructure systems.",
          imageSrc: "/case-study/process2.png",
        },
        {
          number: "03",
          title: "Software Development",
          description:
            "Our engineering team designs and builds a custom tech solution using best-in-class frameworks.",
          imageSrc: "/case-study/process3.png",
        },
        {
          number: "04",
          title: "QA and Deployment",
          description:
            "We thoroughly test the applications to ensure security, performance, and scalability before deployment.",
          imageSrc: "/case-study/process3.png",
        },
      ],
    },
    teamExpertiseSection: {
      headline:
        "Create high-quality Software Solutions with a Highly-experienced Engineering Team",
      paragraphs: [
        "Our agency has the expertise and experience to deliver high-quality tech solutions that meet your unique needs. Our architectures are robust and efficient, designed to provide quick and reliable performance.",
        "We use rigorous testing and validation processes to ensure the effectiveness of our applications and are committed to continuously improving our solutions.",
      ],
    },
    whyChooseUsSection: {
      titlePrefix: "Why Choose Us for",
      titleHighlight: "Tech Solution",
      titleSuffix: " Development?",
      reasons: [
        {
          id: "1",
          title: "Expertise and Experience",
          description:
            "Our dedicated engineers have a deep understanding of the latest modern tech stacks and scalability.",
          titleColorClass: "text-amber-600",
        },
        {
          id: "2",
          title: "Customization and Personalization",
          description:
            "We build custom platforms using scalable infrastructure customized to your business logic.",
          titleColorClass: "text-cyan-600",
        },
        {
          id: "3",
          title: "Quality of Work",
          description:
            "Technical architectures by our team always perform with reliability, stability, and high security standards.",
          titleColorClass: "text-green-600",
        },
        {
          id: "4",
          title: "Customer Support",
          description:
            "We provide excellent proactive monitoring and reliable support following launch.",
          titleColorClass: "text-orange-500",
        },
      ],
    },
    businessModelSection: {
      titleHighlight: "Business Model",
      titleSuffix: "for Tech Solutions",
      description:
        "To develop high-quality software, organizations need to hire engineers with the required technical acumen. Our flexible business hiring models ensure you get the right development expertise.",
      models: [
        {
          id: "dedicated",
          title: "Hire dedicated teams",
          titleColorClass: "text-amber-600",
          listItems: [
            "Hire professional engineers from our pool of developers to work dedicatedly on your deliverables.",
            "The team adjusts to your timelines and communicates regularly through preferred channels.",
            "Predictable costs to help businesses plan their resources effectively.",
          ],
        },
        {
          id: "fixed",
          title: "Fixed time and cost model",
          titleColorClass: "text-blue-600",
          listItems: [
            "Deliverables and engineering timelines are decided beforehand.",
            "The team works strictly according to predefined requirements and milestones.",
            "Cost-effective approach for development projects with well-defined scopes.",
          ],
        },
        {
          id: "hybrid",
          title: "Hybrid hiring model",
          titleColorClass: "text-emerald-600",
          listItems: [
            "Outsource specific development modules or features to our expert team.",
            "Facilitates organizations with limited project development requirements.",
            "A flexible, preferred solution for businesses scaling their technical operations.",
          ],
        },
      ],
    },
    servicesSection: {
      titlePrefix: "Software",
      titleHighlight: "Engineering Services",
      description:
        "Our software engineering services are designed to help businesses build scalable and robust technical solutions. From custom web platforms to cloud infrastructure, we deliver technology that drives operational efficiency.",
      services: [
        {
          id: "1",
          title: "Custom App Development",
          colorClass: "text-amber-600",
          iconName: "Smartphone",
        },
        {
          id: "2",
          title: "Cloud Architecture",
          colorClass: "text-emerald-600",
          iconName: "Cloud",
        },
        {
          id: "3",
          title: "Database Design",
          colorClass: "text-sky-600",
          iconName: "Database",
        },
        {
          id: "4",
          title: "API Integration",
          colorClass: "text-fuchsia-600",
          iconName: "Code",
        },
        {
          id: "5",
          title: "DevOps & Automation",
          colorClass: "text-orange-600",
          iconName: "Settings",
        },
        {
          id: "6",
          title: "Technical Consulting",
          colorClass: "text-indigo-600",
          iconName: "Terminal",
        },
      ],
    },
    callToActionSection: {
      title: "Ready to build your Software?",
      description:
        "Our team of experienced engineers can create customized solutions to meet your specific technical requirements. Contact us today to accelerate your development!",
      buttonText: "Let's Talk",
    },
    industryExperienceSection: {
      titlePrefix: "Industries We",
      titleHighlight: "Serve",
      description:
        "Our tech engineering services deliver robust platforms across various sectors. We've built custom software solutions for diverse global organizations.",
    },
    faqs: [
      {
        question: "What technologies do you specialize in?",
        answer:
          "We primarily work with modern web technologies including React, Next.js, Node.js, and cloud platforms like AWS.",
      },
      {
        question: "Do you offer post-launch support?",
        answer:
          "Yes, we provide ongoing maintenance and support plans to ensure your software remains secure, updated, and highly performant.",
      },
    ],
    testimonials: [
      {
        name: "Alan Turing",
        role: "CTO at StartupInc",
        content:
          "The scalable architecture they built handled our peak load seamlessly.",
        avatar: "https://i.pravatar.cc/150?u=alan",
      },
      {
        name: "Grace Hopper",
        role: "VP Engineering",
        content:
          "Automating our workflows reduced our operational costs significantly.",
        avatar: "https://i.pravatar.cc/150?u=grace",
      },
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
    icon: "Megaphone",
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
      leadText:
        "Driving exceptional organic growth through strategic marketing and data-driven creative campaigns.",
      paragraphs: [
        "We designed a customized media strategy aimed at drastically reducing acquisition costs while maximizing reach and resonance. Our digital marketing team utilized advanced targeting to engage key demographics effectively.",
        "By combining creative storytelling with rigorous optimization across Google and Meta Ads platforms, the resulting campaigns generated incredible improvements in engagement and delivered substantial new revenue.",
      ],
    },
    processSection: {
      titlePrefix: "Our",
      titleHighlight: "Media Solution",
      titleSuffix: " Process",
      subtitle:
        "Effective marketing requires a solid process. Our proven strategy ensures that we deliver high-quality, targeted media solutions.",
      steps: [
        {
          number: "01",
          title: "Audience Discovery",
          description:
            "We identify your target demographic and understand their digital behavior and preferences.",
          imageSrc: "/case-study/process1.png",
        },
        {
          number: "02",
          title: "Creative Development",
          description:
            "We develop compelling ad creatives and storytelling variations tailored for your specific audience.",
          imageSrc: "/case-study/process2.png",
        },
        {
          number: "03",
          title: "Campaign Launch",
          description:
            "Our performance marketing team deploys the campaigns across top digital and social platforms.",
          imageSrc: "/case-study/process3.png",
        },
        {
          number: "04",
          title: "Optimization and Scaling",
          description:
            "We monitor data constantly to optimize ad spend, lower CAC, and scale the best performing assets.",
          imageSrc: "/case-study/process3.png",
        },
      ],
    },
    teamExpertiseSection: {
      headline:
        "Create high-quality Media Campaigns with a Highly-experienced Marketing Team",
      paragraphs: [
        "Our agency has the expertise and experience to deliver high-quality media solutions that meet your unique needs. Our campaigns are targeted and efficient, designed to provide quick and reliable ROI.",
        "We use rigorous testing and validation processes to ensure the effectiveness of our advertisements and are committed to continuously improving our solutions.",
      ],
    },
    whyChooseUsSection: {
      titlePrefix: "Why Choose Us for",
      titleHighlight: "Media Solution",
      titleSuffix: " Campaigns?",
    },
    businessModelSection: {
      titleHighlight: "Business Model",
      titleSuffix: "for Media Campaigns",
      description:
        "Executing successful media campaigns requires structured engagement models. We provide flexible marketing partnerships to maximize your ROI.",
      models: [
        {
          id: "dedicated",
          title: "Retainer Marketing Team",
          titleColorClass: "text-amber-600",
          listItems: [
            "A dedicated team of marketers and media buyers working continuously on your accounts.",
            "Ongoing optimization, daily monitoring, and comprehensive monthly reporting.",
            "Ideal for growing brands needing consistent marketing management.",
          ],
        },
        {
          id: "fixed",
          title: "Campaign-Based Model",
          titleColorClass: "text-blue-600",
          listItems: [
            "We plan and execute specific, time-bound media campaigns.",
            "Clear goals, predefined budgets, and targeted execution.",
            "Perfect for product launches or seasonal marketing pushes.",
          ],
        },
        {
          id: "hybrid",
          title: "Co-managed Campaigns",
          titleColorClass: "text-emerald-600",
          listItems: [
            "We handle specific channels like paid social while your internal team manages others.",
            "Collaborative approach aligning our media buying with your internal content.",
            "Flexible and scalable as your marketing needs change.",
          ],
        },
      ],
    },
    servicesSection: {
      titlePrefix: "Digital Media",
      titleHighlight: "Marketing Services",
      description:
        "Our media marketing services focus on driving measurable growth through strategic advertising. We optimize your campaigns to ensure maximum reach, engagement, and conversion.",
      services: [
        {
          id: "1",
          title: "Paid Social Media",
          colorClass: "text-amber-600",
          iconName: "Share2",
        },
        {
          id: "2",
          title: "Search Engine Ads",
          colorClass: "text-emerald-600",
          iconName: "Search",
        },
        {
          id: "3",
          title: "Creative Production",
          colorClass: "text-sky-600",
          iconName: "Video",
        },
        {
          id: "4",
          title: "Conversion Optimization",
          colorClass: "text-fuchsia-600",
          iconName: "TrendingUp",
        },
        {
          id: "5",
          title: "Analytics & Tracking",
          colorClass: "text-orange-600",
          iconName: "BarChart2",
        },
        {
          id: "6",
          title: "Influencer Partnerships",
          colorClass: "text-indigo-600",
          iconName: "Users",
        },
      ],
    },
    callToActionSection: {
      title: "Ready to scale your Media Campaigns?",
      description:
        "Our performance marketing team can create highly targeted strategies to maximize your ROI. Contact us today to start scaling your organic and paid growth!",
      buttonText: "Let's Talk",
    },
    industryExperienceSection: {
      titlePrefix: "Industry",
      titleHighlight: "Expertise",
      description:
        "Our media marketing services drive growth across all consumer markets. We've optimized campaigns for clients worldwide, maximizing their digital footprint.",
    },
    faqs: [
      {
        question: "How do you measure campaign success?",
        answer:
          "We define clear KPIs at the start of the project, tracking metrics like Customer Acquisition Cost (CAC), Return on Ad Spend (ROAS), and overall engagement.",
      },
      {
        question: "Can you manage our social media accounts?",
        answer:
          "Yes, we offer comprehensive social media management, including content creation, posting schedules, and community engagement.",
      },
    ],
    testimonials: [
      {
        name: "Don Draper",
        role: "Marketing Director",
        content:
          "Their media campaigns drastically lowered our CAC while boosting engagement.",
        avatar: "https://i.pravatar.cc/150?u=don",
      },
      {
        name: "Peggy Olson",
        role: "Social Media Manager",
        content:
          "The creative storytelling variants they tested gave us massive ROI.",
        avatar: "https://i.pravatar.cc/150?u=peggy",
      },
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
    icon: "Search",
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
      leadText:
        "Leveraging deep market insights to uncover competitive advantages and guide strategic decisions.",
      paragraphs: [
        "Our research analysts dove deep into audience data to uncover hidden opportunities and clarify the competitive landscape. We identified untapped market segments through quantitative surveys and thorough qualitative user interviews.",
        "The actionable insights we delivered allowed the client to refine their product-market fit and establish a unique, clear positioning within their industry, forming the foundation for sustained success.",
      ],
    },
    processSection: {
      titlePrefix: "Our",
      titleHighlight: "Research Solution",
      titleSuffix: " Process",
      subtitle:
        "Effective research requires a solid methodology. Our proven insights process ensures accurate, actionable data collection.",
      steps: [
        {
          number: "01",
          title: "Objective Definition",
          description:
            "We outline the core research questions and define exactly what insights will drive business value.",
          imageSrc: "/case-study/process1.png",
        },
        {
          number: "02",
          title: "Study Design",
          description:
            "We construct accurate surveys, user interview frameworks, and select the appropriate analytical tools.",
          imageSrc: "/case-study/process2.png",
        },
        {
          number: "03",
          title: "Data Collection",
          description:
            "Our researchers gather qualitative and quantitative data from key demographics and market segments.",
          imageSrc: "/case-study/process3.png",
        },
        {
          number: "04",
          title: "Analysis and Reporting",
          description:
            "We analyze findings to synthesize actionable recommendations and present detailed competitor landscapes.",
          imageSrc: "/case-study/process3.png",
        },
      ],
    },
    teamExpertiseSection: {
      headline:
        "Create high-quality Market Insights with a Highly-experienced Research Team",
      paragraphs: [
        "Our agency has the expertise and experience to deliver high-quality research solutions that meet your unique needs. Our insights are accurate and efficient, designed to provide quick and reliable strategic direction.",
        "We use rigorous testing and validation processes to ensure the effectiveness of our research and are committed to continuously improving our solutions.",
      ],
    },
    whyChooseUsSection: {
      titlePrefix: "Why Choose Us for",
      titleHighlight: "Market Research",
      titleSuffix: " Insights?",
    },
    businessModelSection: {
      titleHighlight: "Business Model",
      titleSuffix: "for Insights",
      description:
        "Thorough market research requires dedicated analysts. We structure our research engagements to provide actionable data when you need it most.",
      models: [
        {
          id: "dedicated",
          title: "Continuous Insights",
          titleColorClass: "text-amber-600",
          listItems: [
            "An ongoing partnership where we continuously monitor your market and competitors.",
            "Regular reports on emerging trends and shifting consumer preferences.",
            "Provides a persistent strategic advantage for your leadership team.",
          ],
        },
        {
          id: "fixed",
          title: "Project-Based Research",
          titleColorClass: "text-blue-600",
          listItems: [
            "Focused research answering specific business questions or objectives.",
            "Clear deliverables like comprehensive industry audits or consumer surveys.",
            "Cost-effective for businesses needing one-off strategic validation.",
          ],
        },
        {
          id: "hybrid",
          title: "Consultative Approach",
          titleColorClass: "text-emerald-600",
          listItems: [
            "We provide the research frameworks and tools, while analyzing your proprietary data.",
            "Combines external market data with your internal business intelligence.",
            "Tailored for organizations with existing data teams seeking expert guidance.",
          ],
        },
      ],
    },
    servicesSection: {
      titlePrefix: "Market Research",
      titleHighlight: "Data Services",
      description:
        "Our research services provide the data backbone for strategic decisions. We uncover deep consumer insights and map competitive landscapes to guide your business growth.",
      services: [
        {
          id: "1",
          title: "Consumer Surveys",
          colorClass: "text-amber-600",
          iconName: "ClipboardList",
        },
        {
          id: "2",
          title: "Competitor Analysis",
          colorClass: "text-emerald-600",
          iconName: "Shield",
        },
        {
          id: "3",
          title: "User Interviews",
          colorClass: "text-sky-600",
          iconName: "Mic",
        },
        {
          id: "4",
          title: "Market Segmentation",
          colorClass: "text-fuchsia-600",
          iconName: "PieChart",
        },
        {
          id: "5",
          title: "Trend Forecasting",
          colorClass: "text-orange-600",
          iconName: "Compass",
        },
        {
          id: "6",
          title: "Data Visualization",
          colorClass: "text-indigo-600",
          iconName: "LineChart",
        },
      ],
    },
    callToActionSection: {
      title: "Looking for Market Insights?",
      description:
        "Our research analysts provide actionable data tailored to your unique market positioning. Contact us today to discover your competitive advantage!",
      buttonText: "Let's Talk",
    },
    industryExperienceSection: {
      titlePrefix: "Markets We",
      titleHighlight: "Analyze",
      description:
        "Our research services provide accurate insights across different industries. We help global clients understand their unique market landscape.",
    },
    faqs: [
      {
        question: "What types of market research do you conduct?",
        answer:
          "We offer a mix of qualitative and quantitative research, including user interviews, market segmentation, competitor analysis, and trend forecasting.",
      },
      {
        question: "How actionable are your research reports?",
        answer:
          "Our reports are designed specifically to drive business decisions, with clear recommendations and strategic frameworks rather than just raw data.",
      },
    ],
    testimonials: [
      {
        name: "Sherlock Holmes",
        role: "Head of Insights",
        content:
          "The competitive landscape analysis uncovered opportunities we had missed.",
        avatar: "https://i.pravatar.cc/150?u=sherlock",
      },
      {
        name: "Irene Adler",
        role: "Product Manager",
        content:
          "Their user interview frameworks provided clarity on exactly what our customers need.",
        avatar: "https://i.pravatar.cc/150?u=irene",
      },
    ],
  },
];
