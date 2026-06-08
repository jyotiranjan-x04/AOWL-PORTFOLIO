import React from "react";

import { OwlCharacter } from "@/components/mascot/OwlCharacter";
import { SpeechBubble } from "@/components/mascot/SpeechBubble";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export const metadata = {
  title: "About AOWL | The Creative Lab That Sees Differently",
  description:
    "Learn about AOWL (Ad Or What Labs) — the creative marketing laboratory based in Odisha, India, helping brands grow through unconventional thinking.",
};

const values = [
  {
    title: "Clarity Over Clutter",
    description:
      "We strip away the noise. Every strategy, every design, every word has a job to do.",
    icon: "🔍",
  },
  {
    title: "Bold Over Safe",
    description:
      "Safe is forgettable. We push boundaries because that's where the attention lives.",
    icon: "⚡",
  },
  {
    title: "Strategy Over Aesthetics",
    description:
      "Pretty is easy. Effective is hard. We always start with 'why' before 'how it looks'.",
    icon: "🧠",
  },
  {
    title: "Partnership Over Projects",
    description:
      "We don't do one-offs. We invest in understanding your brand like it's our own.",
    icon: "🤝",
  },
];

const philosophy = [
  "An Owl sees what others miss.",
  "Creativity with intelligence.",
  "Marketing with purpose.",
  "Less noise. More impact.",
  "We spot opportunities hiding in plain sight.",
  "Saving brands from boring marketing.",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-brand-white">
      {/* ── Hero ── */}
      <section className="relative py-28 md:py-36 bg-brand-black text-brand-white overflow-hidden">
        {/* Subtle grain overlay */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[url('/noise.svg')] bg-repeat" />

        <div className="container mx-auto px-4 max-w-6xl relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <p className="font-body text-sm uppercase tracking-[0.3em] text-brand-yellow mb-4 font-semibold">
              About AOWL
            </p>
            <h1 className="font-display font-extrabold text-5xl md:text-7xl uppercase leading-[0.95] mb-8">
              We See Things{" "}
              <span className="text-brand-yellow">You Miss.</span>
            </h1>
            <p className="font-body text-xl text-brand-white/80 leading-relaxed max-w-xl">
              AOWL (Ad Or What Labs) is a creative marketing laboratory based in
              Odisha, India. We help brands grow through unconventional thinking,
              strategic creativity, branding, storytelling, and digital
              marketing. We are NOT a conventional agency — we are a creative lab
              that finds what others miss.
            </p>
          </div>

          <div className="flex-1 flex justify-center items-center relative">
            <OwlCharacter state="owl-smug" width={320} height={320} />
            <SpeechBubble
              text="Every brand has a hidden advantage. Most just never find it."
              direction="left"
              className="absolute -left-4 top-4 max-w-[220px]"
            />
          </div>
        </div>
      </section>

      {/* ── The Story ── */}
      <section className="py-24 bg-brand-white border-b-[3px] border-brand-black">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-display font-bold text-4xl md:text-5xl uppercase text-brand-black mb-10">
            The Story
          </h2>
          <div className="space-y-6 font-body text-lg text-brand-gray-dark leading-relaxed">
            <p>
              It started with a question:{" "}
              <strong className="text-brand-black">
                &quot;Why does most marketing look the same?&quot;
              </strong>
            </p>
            <p>
              Every brand has a unique story, a unique strength, a unique
              audience. And yet, almost every marketing agency delivers the same
              templates, the same strategies, the same tired social media posts.
              Copy-paste creativity.
            </p>
            <p>
              We built AOWL because we believed there was a better way. Not more
              marketing — <em>smarter</em> marketing. Not louder — more
              precisely aimed. Like an owl hunting in the dark, we find the
              signal in the noise.
            </p>
            <p>
              [PLACEHOLDER: Additional founding story paragraphs from the client
              about how AOWL was created, who the founders are, and the journey
              so far.]
            </p>
          </div>
        </div>
      </section>

      {/* ── Mission / Vision ── */}
      <section className="py-24 bg-brand-yellow border-b-[3px] border-brand-black">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-brand-white p-10 border-[3px] border-brand-black shadow-[8px_8px_0px_0px_#0A0A0A]">
              <div className="w-12 h-12 bg-brand-red text-brand-white flex items-center justify-center border-[3px] border-brand-black font-display font-bold text-xl mb-6">
                M
              </div>
              <h3 className="font-display font-bold text-3xl uppercase text-brand-black mb-4">
                Our Mission
              </h3>
              <p className="font-body text-lg text-brand-gray-dark leading-relaxed">
                To help ambitious brands break free from mediocre marketing
                through sharp creative strategy, unconventional thinking, and
                storytelling that actually moves people to act.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-brand-white p-10 border-[3px] border-brand-black shadow-[8px_8px_0px_0px_#0A0A0A]">
              <div className="w-12 h-12 bg-brand-black text-brand-yellow flex items-center justify-center border-[3px] border-brand-black font-display font-bold text-xl mb-6">
                V
              </div>
              <h3 className="font-display font-bold text-3xl uppercase text-brand-black mb-4">
                Our Vision
              </h3>
              <p className="font-body text-lg text-brand-gray-dark leading-relaxed">
                To become India&apos;s most respected creative lab — known not
                for volume, but for impact. The agency brands call when they want
                to be unforgettable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-24 bg-brand-white border-b-[3px] border-brand-black">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="font-display font-bold text-4xl md:text-5xl uppercase text-brand-black mb-4">
            What We Believe
          </h2>
          <p className="font-body text-xl text-brand-gray-dark mb-16 max-w-2xl">
            These aren&apos;t wall-poster values. They shape every brief, every
            brainstorm, every deliverable.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {values.map((v) => (
              <div
                key={v.title}
                className="flex gap-6 p-8 border-[3px] border-brand-black bg-brand-white hover:bg-brand-gray-light transition-colors duration-300 group"
              >
                <div className="text-4xl shrink-0 mt-1">{v.icon}</div>
                <div>
                  <h3 className="font-display font-bold text-2xl uppercase text-brand-black mb-2 group-hover:text-brand-red transition-colors">
                    {v.title}
                  </h3>
                  <p className="font-body text-brand-gray-dark leading-relaxed">
                    {v.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Philosophy Wall ── */}
      <section className="py-24 bg-brand-black text-brand-white border-b-[3px] border-brand-black">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <h2 className="font-display font-bold text-4xl md:text-5xl uppercase text-brand-yellow mb-16">
            The Owl&apos;s Philosophy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {philosophy.map((line, idx) => (
              <div
                key={idx}
                className="border-[2px] border-brand-yellow/30 px-8 py-6 hover:border-brand-yellow hover:bg-brand-yellow/5 transition-all duration-300"
              >
                <p className="font-comic text-xl italic text-brand-white/90">
                  &ldquo;{line}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-32 bg-brand-yellow text-center px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="flex justify-center mb-8">
            <OwlCharacter state="owl-pointing" width={120} height={120} />
          </div>
          <h2 className="font-display font-extrabold text-4xl md:text-6xl uppercase text-brand-black mb-8">
            Ready to see what you&apos;ve been missing?
          </h2>
          <Link href="/contact">
            <Button variant="primary" size="lg" className="text-xl px-12 py-6">
              Let&apos;s Talk
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
