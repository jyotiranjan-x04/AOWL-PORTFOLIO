import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";

// Mock data matching Sanity schema structure
const MOCK_DATA = {
  "rebranding-odisha-tourism": {
    title: "Rebranding Odisha Tourism",
    client: "Department of Tourism",
    industry: "Travel & Leisure",
    tags: ["Branding", "Creative Campaigns"],
    coverImage: "/Professor_Owl_with_notepad_202606081915.jpeg",
    theProblem: "The state was perceived only as a heritage destination, ignoring its vast natural and modern attractions.",
    theInsight: "Tourists don't just want monuments; they want experiences. They are looking for 'India's best kept secret'.",
    theSolution: "A complete overhaul of the brand identity, introducing vibrant colors, experiential campaigns, and influencer-led digital storytelling.",
    theResult: "45% increase in domestic footfall within the first year and a 200% spike in social media engagement.",
    owlFinalNote: "Sometimes the biggest secret is just waiting for the right spotlight."
  }
};

export function generateStaticParams() {
  return Object.keys(MOCK_DATA).map((slug) => ({ slug }));
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const data = MOCK_DATA[slug as keyof typeof MOCK_DATA];

  if (!data) {
    notFound();
  }

  return (
    <article className="min-h-screen bg-brand-white">
      {/* Cover */}
      <header className="relative w-full h-[60vh] min-h-[500px] border-b-[3px] border-brand-black bg-brand-yellow flex items-end pb-16">
        <div className="absolute inset-0 opacity-20">
          <Image src={data.coverImage} alt={data.title} fill className="object-cover mix-blend-multiply" />
        </div>
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <div className="flex gap-2 mb-4">
            {data.tags.map(tag => (
              <span key={tag} className="bg-brand-black text-brand-white text-xs font-bold uppercase px-3 py-1 rounded-full">{tag}</span>
            ))}
          </div>
          <h1 className="font-display font-extrabold text-5xl md:text-7xl uppercase text-brand-black mb-4">{data.title}</h1>
          <div className="flex gap-6 font-body text-brand-black/80 text-lg font-medium">
            <span><strong>Client:</strong> {data.client}</span>
            <span><strong>Industry:</strong> {data.industry}</span>
          </div>
        </div>
      </header>

      {/* Chapters */}
      <div className="container mx-auto px-4 max-w-4xl py-24 space-y-24">
        <section className="border-l-[4px] border-brand-red pl-8">
          <h2 className="font-display font-bold text-3xl uppercase text-brand-black mb-4">Chapter 1: The Problem</h2>
          <p className="font-body text-xl text-brand-gray-dark leading-relaxed">{data.theProblem}</p>
        </section>

        <section className="border-l-[4px] border-brand-yellow pl-8">
          <h2 className="font-display font-bold text-3xl uppercase text-brand-black mb-4">Chapter 2: The Insight</h2>
          <p className="font-body text-xl text-brand-gray-dark leading-relaxed">{data.theInsight}</p>
        </section>

        <section className="border-l-[4px] border-brand-black pl-8">
          <h2 className="font-display font-bold text-3xl uppercase text-brand-black mb-4">Chapter 3: The Solution</h2>
          <p className="font-body text-xl text-brand-gray-dark leading-relaxed">{data.theSolution}</p>
        </section>

        <section className="bg-brand-black text-brand-white p-12 relative overflow-hidden shadow-[8px_8px_0px_0px_#FFD600]">
          <h2 className="font-display font-bold text-3xl uppercase mb-4 text-brand-yellow">Chapter 4: The Result</h2>
          <p className="font-body text-2xl font-bold leading-relaxed relative z-10">{data.theResult}</p>
        </section>

        {/* Owl's Final Note */}
        <section className="mt-16 flex items-start gap-6 bg-brand-gray-light p-8 border-[3px] border-brand-black">
          <div className="w-24 h-24 shrink-0 relative">
            <Image src="/Professor_Owl_with_notepad_202606081915.jpeg" alt="Owl Note" fill className="object-contain" />
          </div>
          <div>
            <h3 className="font-display font-bold text-xl uppercase mb-2">Owl&apos;s Final Note</h3>
            <p className="font-comic text-lg text-brand-gray-dark">&quot;{data.owlFinalNote}&quot;</p>
          </div>
        </section>
      </div>
    </article>
  );
}
