import React from 'react';

export interface BusinessModel {
  id: string;
  title: string;
  titleColorClass: string;
  listItems: string[];
}

export interface BusinessModelSectionProps {
  titleHighlight?: string;
  titleSuffix?: string;
  description?: string;
  models?: BusinessModel[];
}

const defaultModels: BusinessModel[] = [
  {
    id: "dedicated",
    title: "Hire dedicated teams",
    titleColorClass: "text-amber-600",
    listItems: [
      "In this model, you can hire professionals for your project from our pool of developers. This team dedicatedly works on your deliverables.",
      "This team will adjust as per your timelines and communicate regularly through preferred channels.",
      "The cost of the project will be discussed in advance so that small and medium-sized businesses can plan effectively."
    ]
  },
  {
    id: "fixed",
    title: "Fixed time and cost model",
    titleColorClass: "text-blue-600",
    listItems: [
      "In this model, the deliverables and the teams are decided beforehand. They will work respectively to the predefined requirements and milestones only.",
      "This is a preferred model for small-sized businesses with lean budgets.",
      "It is a cost-effective approach for projects with limited deliverables."
    ]
  },
  {
    id: "hybrid",
    title: "Hybrid hiring model",
    titleColorClass: "text-emerald-600",
    listItems: [
      "In this model, the organizations outsource limited deliverables with us.",
      "The engagement model facilitates organizations to approach us with limited and defined project development requirements.",
      "It is a preferred solution for any-sized business."
    ]
  }
];

export default function BusinessModelSection({
  titleHighlight = "Business Model",
  titleSuffix = "",
  description = "To develop a high-quality solution, any organization needs to engage professionals with the required acumen. It is only the hired professional team who will work diligently to deliver a delightful experience. Our business engagement models are:",
  models = defaultModels
}: BusinessModelSectionProps) {
  
  // Helper to render icons based on index
  const renderIcon = (index: number) => {
    if (index === 0) {
      return (
        <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 90C72.0914 90 90 72.0914 90 50C90 27.9086 72.0914 10 50 10C27.9086 10 10 27.9086 10 50C10 72.0914 27.9086 90 50 90Z" stroke="#374151" strokeWidth="2"/>
          <path d="M35 15C35 15 40 5 50 5C60 5 65 15 65 15" stroke="#374151" strokeWidth="2" strokeLinecap="round"/>
          <path d="M30 50L50 45L65 45" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    }
    if (index === 1) {
      return (
        <svg width="90" height="80" viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="30" cy="40" r="18" stroke="#374151" strokeWidth="1.5" strokeDasharray="4 4"/>
          <circle cx="60" cy="50" r="18" stroke="#374151" strokeWidth="1.5" strokeDasharray="4 4"/>
          <circle cx="90" cy="35" r="18" stroke="#374151" strokeWidth="1.5" strokeDasharray="4 4"/>
        </svg>
      );
    }
    return (
      <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 80L90 80" stroke="#374151" strokeWidth="1.5" strokeDasharray="4 4"/>
        <path d="M90 80V50H65V35H40V20" stroke="#374151" strokeWidth="1.5" strokeDasharray="4 4"/>
        <path d="M10 80C25 50 50 15 90 15" stroke="#374151" strokeWidth="2"/>
        <circle cx="10" cy="80" r="3" fill="#374151"/>
        <circle cx="90" cy="15" r="3" fill="#374151"/>
      </svg>
    );
  };

  return (
    <div className="bg-white py-16 px-4 sm:px-6 lg:px-8 font-sans relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
            <span className="relative inline-block">
              <span className="relative z-10">{titleHighlight}</span>
              <span className="absolute bottom-1 left-0 w-full h-4 bg-rose-200 -z-10 rounded-sm"></span>
            </span>
            {titleSuffix ? ` ${titleSuffix}` : ''}
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            {description}
          </p>
        </div>

        {/* 3-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {models.map((model, index) => (
            <div key={model.id}>
              <div className="h-32 flex items-center mb-4">
                {renderIcon(index % 3)}
              </div>
              <h3 className={`text-xl font-bold mb-6 ${model.titleColorClass || 'text-gray-900'}`}>{model.title}</h3>
              <ul className="space-y-4">
                {model.listItems.map((item, i) => (
                  <ListItem key={i}>{item}</ListItem>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Chat Widget */}
      <div className="fixed bottom-6 right-6 flex items-center gap-3 bg-white px-4 py-2 rounded-full shadow-lg border border-gray-100 cursor-pointer hover:shadow-xl transition-shadow z-50">
        <span className="text-sm font-semibold text-gray-800">Need assistance? Chat with us!</span>
        <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 22C12 22 21 16 21 9C21 4.5 17 2 12 2C7 2 3 4.5 3 9C3 16 12 22 12 22Z"/>
          </svg>
        </div>
      </div>
    </div>
  );
}

// Reusable List Item Component with Check Icon
const ListItem = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start group">
    <div className="shrink-0 mt-1 mr-3">
      <svg className="w-5 h-5 text-gray-400 group-hover:text-emerald-500 transition-colors" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 12L11 15L16 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
    <span className="text-gray-600 text-sm md:text-base leading-relaxed">
      {children}
    </span>
  </li>
);
