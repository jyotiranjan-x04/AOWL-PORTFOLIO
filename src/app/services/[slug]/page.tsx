import { notFound } from "next/navigation";
import { ServiceTemplate, ServiceTemplateProps } from "@/components/services/ServiceTemplate";

const placeholderPanels = [
  { caption: "[PLACEHOLDER: Pain point 1]", imageUrl: "/Professor_Owl_with_notepad_202606081915.jpeg" },
  { caption: "[PLACEHOLDER: Pain point 2]", imageUrl: "/Professor_Owl_with_notepad_202606081915.jpeg" },
  { caption: "[PLACEHOLDER: Pain point 3]", imageUrl: "/Professor_Owl_with_notepad_202606081915.jpeg" },
  { caption: "[PLACEHOLDER: Solution]", imageUrl: "/Professor_Owl_swooping_with_oppo…_202606081922.jpeg" }
];

const placeholderDeliverables = [
  { name: "[PLACEHOLDER: Deliverable 1]", description: "[PLACEHOLDER: Detailed description of what the client actually receives.]" },
  { name: "[PLACEHOLDER: Deliverable 2]", description: "[PLACEHOLDER: Detailed description of what the client actually receives.]" },
  { name: "[PLACEHOLDER: Deliverable 3]", description: "[PLACEHOLDER: Detailed description of what the client actually receives.]" },
  { name: "[PLACEHOLDER: Deliverable 4]", description: "[PLACEHOLDER: Detailed description of what the client actually receives.]" }
];

const SERVICES_DATA: Record<string, ServiceTemplateProps> = {
  "branding": {
    title: "Brand Identity Design",
    owlQuote: "Generic is the enemy. Let me show you what bold looks like.",
    description: "Your brand should walk into a room and be remembered. [PLACEHOLDER: A few more sentences elaborating on the branding service value proposition.]",
    problemPanels: placeholderPanels,
    deliverables: placeholderDeliverables,
  },
  "creative-campaigns": {
    title: "Creative Campaigns",
    owlQuote: "Campaigns that don't just run. They haunt.",
    description: "[PLACEHOLDER: Detailed description of creative campaign services and how they drive results.]",
    problemPanels: placeholderPanels,
    deliverables: placeholderDeliverables,
  },
  "social-media": {
    title: "Social Media",
    owlQuote: "Social without strategy is just noise. Follow me.",
    description: "Not more posts. Better conversations. [PLACEHOLDER: Detailed description of social media services.]",
    problemPanels: placeholderPanels,
    deliverables: placeholderDeliverables,
  },
  "performance-marketing": {
    title: "Performance Marketing",
    owlQuote: "Traffic without conversion is torture. I know exactly why.",
    description: "Every rupee should work. Here's how we make it. [PLACEHOLDER: Detailed description.]",
    problemPanels: placeholderPanels,
    deliverables: placeholderDeliverables,
  },
  "content-creation": {
    title: "Content Creation",
    owlQuote: "Every brand has a story. Yours just hasn't been told yet.",
    description: "Words and visuals that make people stop scrolling. [PLACEHOLDER: Detailed description.]",
    problemPanels: placeholderPanels,
    deliverables: placeholderDeliverables,
  },
  "website-design": {
    title: "Website Design",
    owlQuote: "Your website is your best salesperson. Is it doing its job?",
    description: "Your website is your best salesperson. Is it doing its job? [PLACEHOLDER: Detailed description.]",
    problemPanels: placeholderPanels,
    deliverables: placeholderDeliverables,
  },
  "startup-growth": {
    title: "Startup Growth Strategy",
    owlQuote: "A startup with no direction is a plane without a runway. Let's build one.",
    description: "From zero to noticed. We map the whole journey. [PLACEHOLDER: Detailed description.]",
    problemPanels: placeholderPanels,
    deliverables: placeholderDeliverables,
  }
};

export function generateStaticParams() {
  return Object.keys(SERVICES_DATA).map((slug) => ({ slug }));
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const data = SERVICES_DATA[slug];
  
  if (!data) {
    notFound();
  }

  return <ServiceTemplate {...data} />;
}
