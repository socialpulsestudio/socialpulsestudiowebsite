import { notFound } from "next/navigation";
import { caseStudies } from "@/constants/case-studies";
import { ArrowLeft, CheckCircle2, Cpu, Target, Trophy } from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({
    id: cs.id,
  }));
}

const CaseStudyPage = async ({ params }: PageProps) => {
  const { id } = await params;
  const caseStudy = caseStudies.find((cs) => cs.id === id);

  if (!caseStudy) {
    notFound();
  }

  return (
    <main className="min-h-screen pt-32 pb-24 px-4 bg-white selection:bg-orange-100 selection:text-orange-900">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors mb-12 group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
          Back to Services
        </Link>

        {/* Hero Section */}
        <div className="mb-20">
          <div className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase rounded-full bg-linear-to-r from-orange-400 to-pink-500 text-white shadow-lg shadow-orange-200">
            Case Study: {caseStudy.category}
          </div>
          <h1 className="text-5xl md:text-7xl font-bold font-montserrat text-gray-900 mb-8 leading-tight tracking-tight">
            {caseStudy.title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 font-inter leading-relaxed max-w-3xl mb-12">
            {caseStudy.fullDescription}
          </p>

          {/* Featured Image Placeholder */}
          <div className="w-full h-[400px] md:h-[600px] rounded-[40px] bg-linear-to-br from-gray-100 via-orange-50 to-pink-50 border border-gray-100 overflow-hidden relative group">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-20 h-20 rounded-2xl bg-white/50 backdrop-blur-md shadow-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-500">
                  <Target className="w-10 h-10 text-orange-400" />
                </div>
                <p className="text-gray-400 font-medium font-inter">
                  Featured Project Visualization
                </p>
              </div>
            </div>
            {/* Glossy overlay */}
            <div className="absolute inset-0 bg-linear-to-tr from-white/20 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Challenge & Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <div className="p-10 rounded-3xl bg-gray-50 border border-gray-100 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <Target className="w-24 h-24 text-gray-900" />
            </div>
            <h2 className="text-2xl font-bold font-montserrat text-gray-900 mb-8 flex items-center">
              <span className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mr-4">
                <Target className="w-5 h-5" />
              </span>
              The Challenge
            </h2>
            <ul className="space-y-4">
              {caseStudy.challenges.map((challenge, index) => (
                <li
                  key={index}
                  className="flex items-start text-gray-600 font-inter leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2.5 mr-3 shrink-0" />
                  {challenge}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-10 rounded-3xl bg-gray-900 text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <Trophy className="w-24 h-24 text-white" />
            </div>
            <h2 className="text-2xl font-bold font-montserrat mb-8 flex items-center">
              <span className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center mr-4">
                <Trophy className="w-5 h-5" />
              </span>
              The Outcome
            </h2>
            <ul className="space-y-6">
              {caseStudy.results.map((result, index) => (
                <li
                  key={index}
                  className="flex items-start transition-transform hover:translate-x-1 duration-300"
                >
                  <CheckCircle2 className="w-6 h-6 text-green-400 mr-4 shrink-0" />
                  <span className="text-lg text-gray-200 font-medium leading-tight">
                    {result}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Technologies / Expertise */}
        <div className="border-t border-gray-100 pt-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl font-bold font-montserrat text-gray-900 mb-2">
                Expertise Applied
              </h2>
              <p className="text-gray-500 font-inter">
                Specialized tools and methodologies used in this project.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {caseStudy.technologies.map((tech, index) => (
                <div
                  key={index}
                  className="px-6 py-3 rounded-2xl bg-gray-50 border border-gray-100 text-gray-700 font-medium font-inter hover:border-orange-200 hover:bg-orange-50 transition-all duration-300 flex items-center"
                >
                  <Cpu className="w-4 h-4 mr-2 text-orange-400" />
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-32 p-12 rounded-[40px] bg-linear-to-br from-gray-900 via-gray-800 to-black text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
          <h2 className="text-3xl md:text-4xl font-bold font-montserrat text-white mb-6 relative z-10">
            Ready to ignite <span className="text-orange-400">your</span> brand?
          </h2>
          <p className="text-gray-400 mb-10 text-lg max-w-xl mx-auto relative z-10">
            Let's build something extraordinary together. Our team is ready to
            scale your vision.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-10 py-4 bg-white text-gray-900 rounded-full font-bold transition-all hover:scale-105 hover:shadow-2xl hover:shadow-white/10 relative z-10"
          >
            Start a Project
          </Link>
        </div>
      </div>
    </main>
  );
};

export default CaseStudyPage;
