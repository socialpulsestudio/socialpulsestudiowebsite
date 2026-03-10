import { notFound } from "next/navigation";
import { caseStudies } from "@/constants/case-studies";
import { CheckCircle2, Cpu, Target, Trophy } from "lucide-react";
import Link from "next/link";
import CaseStudyHero from "@/modules/casestudies/ui/components/CaseStudyHero";
import AboutCompanySection from "@/modules/casestudies/ui/components/AboutCompanySection";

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
    <main className="min-h-screen bg-white selection:bg-orange-100 selection:text-orange-900">
      {/* Hero Section */}
      <CaseStudyHero caseStudy={caseStudy} />

      {/* About Company Section */}
      <AboutCompanySection caseStudy={caseStudy} />
    </main>
  );
};

export default CaseStudyPage;
