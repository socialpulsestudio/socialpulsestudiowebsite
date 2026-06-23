import SectionHeader from "@/components/section/Sectionheader";
import SectionTitle from "@/components/section/Sectiontitle ";
import { Star } from "lucide-react";
import React from "react";
import ProjectMarquee from "../components/ProjectMarquee";

const ProjectView = () => {
  return (
    <div className="w-full py-10 px-4">
      <div className="w-full flex justify-center gap-2 flex-col items-center">
        <SectionHeader icon={Star} title="OUR WORK" />

        <SectionTitle
          className="flex items-center justify-center flex-col "
          title="Real Clients. Real Results. No Vanity Metrics."
          description="A selection of projects across ed-tech, SaaS, social platforms, and enterprise. Each one built
to solve a real business problem and deliver a measurable outcome."
        />
      </div>

      <div className="w-full mt-12">
        <ProjectMarquee />
      </div>
    </div>
  );
};

export default ProjectView;
