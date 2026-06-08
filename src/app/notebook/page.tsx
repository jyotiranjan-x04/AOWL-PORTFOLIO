import React from "react";
import Link from "next/link";
import Image from "next/image";

const MOCK_POSTS = [
  {
    id: "1",
    slug: "why-nobody-reads-your-ads",
    title: "Why Nobody Reads Your Ads (And How to Fix It)",
    excerpt: "You spend thousands on media buying, but your copy is putting people to sleep. Here is what you are missing.",
    date: "June 8, 2026",
    category: "Copywriting",
    author: "Professor Owl",
    image: "/Professor_Owl_with_notepad_202606081915.jpeg"
  },
  {
    id: "2",
    slug: "startup-branding-mistakes",
    title: "5 Startup Branding Mistakes That Cost Millions",
    excerpt: "No, a new logo won't fix your underlying identity crisis. Let's dig deeper into startup branding.",
    date: "June 2, 2026",
    category: "Branding",
    author: "Professor Owl",
    image: "/Professor_Owl_swooping_with_oppo…_202606081922.jpeg"
  }
];

export const metadata = {
  title: "The Owl's Notebook | AOWL Blog",
  description: "Insights, thoughts, and rants from the AOWL creative team.",
};

export default function NotebookIndexPage() {
  return (
    <div className="min-h-screen bg-brand-paper pt-24 pb-32">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Blog Header Custom Visual */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-16 p-8 bg-brand-white border-[3px] border-brand-black shadow-[8px_8px_0px_0px_#0A0A0A]">
          <div className="flex-1">
            <h1 className="font-display font-extrabold text-5xl md:text-6xl uppercase text-brand-black mb-4">
              The Owl&apos;s <span className="text-brand-red">Notebook</span>
            </h1>
            <p className="font-body text-xl text-brand-gray-dark">
              Raw thoughts, creative rants, and occasionally useful marketing advice. Read at your own risk.
            </p>
          </div>
          <div className="w-48 h-48 relative shrink-0">
            {/* Using a placeholder visual that roughly matches the "owl writing" prompt */}
            <Image src="/Professor_Owl_with_notepad_202606081915.jpeg" alt="Owl writing in notebook" fill className="object-contain" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MOCK_POSTS.map((post) => (
            <Link href={`/notebook/${post.slug}`} key={post.id} className="group flex flex-col border-[3px] border-brand-black bg-brand-white hover:translate-y-[-4px] hover:shadow-[8px_8px_0px_0px_#0A0A0A] transition-all duration-300">
              <div className="relative h-64 w-full border-b-[3px] border-brand-black overflow-hidden">
                <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-brand-yellow px-3 py-1 border-[2px] border-brand-black font-bold uppercase text-xs">
                  {post.category}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-sm font-bold text-brand-gray-mid mb-2 uppercase tracking-wider">{post.date}</p>
                <h2 className="font-display font-bold text-2xl uppercase mb-3 group-hover:text-brand-red transition-colors">{post.title}</h2>
                <p className="font-body text-brand-gray-dark mb-6 flex-1">{post.excerpt}</p>
                <div className="mt-auto font-bold uppercase text-sm border-t-2 border-brand-black/10 pt-4 flex items-center justify-between">
                  <span>By {post.author}</span>
                  <span className="text-brand-red">Read Post →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
