import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";

const MOCK_POSTS_DATA = {
  "why-nobody-reads-your-ads": {
    title: "Why Nobody Reads Your Ads (And How to Fix It)",
    content: "If you are writing ads that sound like every other ad in your industry, you are invisible. [PLACEHOLDER: Detailed blog content.]",
    date: "June 8, 2026",
    category: "Copywriting",
    author: "Professor Owl",
    image: "/Professor_Owl_with_notepad_202606081915.jpeg"
  },
  "startup-branding-mistakes": {
    title: "5 Startup Branding Mistakes That Cost Millions",
    content: "Founders love to rush into logo design before figuring out who they actually are. [PLACEHOLDER: Detailed blog content.]",
    date: "June 2, 2026",
    category: "Branding",
    author: "Professor Owl",
    image: "/Professor_Owl_swooping_with_oppo…_202606081922.jpeg"
  }
};

export function generateStaticParams() {
  return Object.keys(MOCK_POSTS_DATA).map((slug) => ({ slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const post = MOCK_POSTS_DATA[slug as keyof typeof MOCK_POSTS_DATA];

  if (!post) {
    notFound();
  }

  return (
    <article className="min-h-screen bg-brand-paper pb-32">
      <header className="relative h-[40vh] min-h-[400px] border-b-[3px] border-brand-black overflow-hidden flex items-center justify-center">
        <Image src={post.image} alt={post.title} fill className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-paper to-transparent" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl pt-20">
          <div className="inline-block bg-brand-yellow px-4 py-1 border-[2px] border-brand-black font-bold uppercase text-sm mb-6">
            {post.category}
          </div>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl uppercase text-brand-black mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center justify-center gap-4 text-sm font-bold uppercase text-brand-gray-dark">
            <span>{post.date}</span>
            <span>•</span>
            <span>By {post.author}</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 max-w-3xl mt-16">
        <div className="prose prose-lg prose-headings:font-display prose-headings:font-bold prose-headings:uppercase prose-a:text-brand-red prose-a:font-bold max-w-none text-brand-gray-dark">
          <p className="lead text-2xl font-medium text-brand-black mb-8">{post.content}</p>
          <h2>The Main Issue</h2>
          <p>[PLACEHOLDER: Paragraph 1 of the article. It continues here exploring the core issue identified in the lead.]</p>
          <p>[PLACEHOLDER: Paragraph 2 exploring the topic further.]</p>
          
          <h3>Actionable Advice</h3>
          <ul>
            <li>Stop using generic jargon.</li>
            <li>Focus on the specific pain point.</li>
            <li>Stand out visually.</li>
          </ul>

          <blockquote>
            &quot;Good marketing makes the company look smart. Great marketing makes the customer feel smart.&quot;
          </blockquote>
        </div>
      </div>
    </article>
  );
}
