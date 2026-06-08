import React from "react";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";

const MOCK_CASE_STUDIES = [
  {
    id: "1",
    slug: "rebranding-odisha-tourism",
    clientName: "Department of Tourism",
    industry: "Travel & Leisure",
    resultStat: "45% Increase in Footfall",
    imageUrl: "/Professor_Owl_with_notepad_202606081915.jpeg"
  },
  {
    id: "2",
    slug: "startup-x-growth",
    clientName: "Startup X",
    industry: "Fintech",
    resultStat: "1M Active Users",
    imageUrl: "/Professor_Owl_swooping_with_oppo…_202606081922.jpeg"
  }
];

export const metadata = {
  title: "Our Work | AOWL",
  description: "Explore how AOWL solves marketing challenges for brands across India.",
};

export default function WorkIndexPage() {
  return (
    <div className="min-h-screen bg-brand-white pt-24 pb-32">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="font-display font-extrabold text-5xl md:text-7xl uppercase text-brand-black mb-6">
          Work That Did <span className="text-brand-yellow drop-shadow-[2px_2px_0px_#0A0A0A]">Something.</span>
        </h1>
        <p className="font-body text-xl text-brand-gray-dark max-w-2xl mb-16">
          Not just pretty. Purposeful. Here&apos;s a collection of problems we solved when others gave up.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_CASE_STUDIES.map((study) => (
            <CaseStudyCard
              key={study.id}
              slug={study.slug}
              clientName={study.clientName}
              industry={study.industry}
              resultStat={study.resultStat}
              imageUrl={study.imageUrl}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
