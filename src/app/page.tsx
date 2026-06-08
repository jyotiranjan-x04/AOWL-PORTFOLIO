import { IntroSequence } from "@/components/home/IntroSequence";
import { TheProblemSection } from "@/components/home/TheProblemSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ObservationsSection } from "@/components/home/ObservationsSection";
import { Button } from "@/components/ui/Button";
import JsonLd, { organizationSchema, webSiteSchema } from "@/components/seo/JsonLd";

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-brand-white">
      <JsonLd data={organizationSchema()} />
      <JsonLd data={webSiteSchema()} />
      {/* Phase 5: Hero Intro */}
      <IntroSequence />
      
      {/* Phase 6: The Problem Section (4 Comic Panels) */}
      <TheProblemSection />

      {/* Phase 6: Services Grid */}
      <ServicesSection />

      {/* Phase 6: Observations (Cork board) */}
      <ObservationsSection />

      {/* Phase 6: Final CTA */}
      <section className="py-32 bg-brand-yellow border-b-[3px] border-brand-black relative overflow-hidden">
        {/* Simple comic halftone pattern using CSS radial gradients */}
        <div 
          className="absolute inset-0 z-0 opacity-10 mix-blend-overlay"
          style={{
            backgroundImage: "radial-gradient(#000 2px, transparent 2px)",
            backgroundSize: "16px 16px"
          }}
        />

        <div className="container mx-auto px-4 text-center relative z-10 flex flex-col items-center">
          <h2 className="font-display font-extrabold text-5xl md:text-7xl uppercase text-brand-black max-w-4xl tracking-tight leading-none mb-8">
            Ready to stop boring your customers?
          </h2>
          <p className="font-body text-xl md:text-2xl text-brand-black/80 max-w-2xl mb-10">
            Drop us a line. We promise not to use corporate buzzwords or ask you to &quot;synergize&quot;.
          </p>
          <Button variant="primary" size="lg" className="text-xl px-12 py-6">
            Enter The Lab
          </Button>
        </div>
      </section>
    </div>
  );
}
