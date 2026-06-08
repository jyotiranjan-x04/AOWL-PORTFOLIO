  AOWL  
Ad Or What Labs
"We See Things You Miss."
FULL PROJECT REQUIREMENTS DOCUMENT
Prepared for: Antigravity Development Team
Version: 1.0 | Status: Final for Build | Date: June 2026

⚠ ALL SPECIFICATIONS IN THIS DOCUMENT ARE FINAL. NO ASSUMPTIONS PERMITTED. RAISE QUERIES BEFORE BUILD, NOT DURING.


1. Project Overview & Brand Identity
About the Client
AOWL (Ad Or What Labs) is a creative marketing laboratory based in Odisha, India. They help brands grow through unconventional thinking, strategic creativity, branding, storytelling, and digital marketing. They are NOT a conventional agency — they are a creative lab that finds what others miss.
Logo
⚠ The client has provided logo file: aowl-logo.png. Features: red lightbulb + lightning bolt on yellow background. Bold lowercase 'ad or what' stacked text. Extract exact yellow and red hex values via pixel picker BEFORE writing any CSS. Do not approximate.
Brand Philosophy
"An Owl sees what others miss."
Core Brand Message
"We See Things You Miss."
Supporting Copy Lines (use verbatim across site)
•Creativity with intelligence.
•Marketing with purpose.
•Less noise. More impact.
•We spot opportunities hiding in plain sight.
•Saving brands from boring marketing.
Target Audience
Segment	Description	Priority
Startup Founders	Early to growth stage, need brand + marketing foundation	Primary
SMEs & Small Businesses	Tired of generic agencies, want differentiation	Primary
FMCG / Real Estate / Education / Healthcare	Established brands in India seeking creative refresh	Secondary


2. Website Experience Philosophy
This website is NOT a brochure site. It is an interactive story that the visitor experiences, not reads.
Storytelling Structure — 5-Act Narrative Arc
Act	What Happens	Emotional Beat
Act 1	Visitor lands → sees a stressed person surrounded by bad marketing	Recognition ('that's me')
Act 2	The Owl appears and asks questions → MCP choice panel	Curiosity + Relief
Act 3	The Owl flies them to the relevant solution page	Delight + Trust
Act 4	Problem → Insight → Solution → Result (service storytelling)	Confidence
Act 5	CTA + Contact	Action
Design Aesthetic
Minimalist Comic Book — not childish, not corporate. Think: Premium graphic novel meets modern SaaS, editorial illustration meets startup minimalism, Duolingo's storytelling + Stripe's cleanliness + Linear's precision.


3. Intro Sequence — Storytelling Entry Flow
⚠ THIS IS THE MOST IMPORTANT SECTION. BUILD THIS EXACTLY AS SPECIFIED. DO NOT SIMPLIFY OR ALTER THE LOGIC.
Trigger
Activate on first load of homepage. Use sessionStorage key 'aowl_intro_seen' to prevent repeat within same session. First-time visitor = show intro. Returning visitor in session = skip to homepage directly.
Stage 1 — The Stressed Person (0–2s)
•Full viewport black canvas with subtle film-grain texture overlay
•Animated 2D illustrated character: person at a messy desk, visibly stressed
•Papers flying around labeled: 'LOW REACH', 'NO LEADS', 'BORING ADS', 'ZERO SALES'
•Laptop open showing a flat downward graph
•Sweat drops animated, thought bubble with confused emojis
•Comic style: black outlines, minimal fill, yellow accent highlights
•Animation: character slides in from bottom-left with spring easing
Stage 2 — The Owl Appears (2–4s)
•Professor Owl flies in from top-right corner on arc path
•Spectacles, notepad, calm expression
•Animation: cubic-bezier arc, wings flap 3 times during entry
•Lands on a perch that appears at right side of scene (bounce settle)
•Optional: soft 'whoosh' sound effect, default OFF, user toggleable
Stage 3 — The Owl Speaks (4–7s)
•Comic speech bubble appears above owl
•Text types out at 40ms per character (typewriter effect)
"Hey. You look stressed. What's going on with your brand?"
•Blinking cursor blinks twice after text completes, then disappears
Stage 4 — The MCP Panel (7s)
The Main Choice Panel (MCP) slides up from the bottom. Panel title: 'TELL THE OWL YOUR PROBLEM' (small caps, tracked).
Display 6 animated choice cards with 100ms stagger delay between each:
Card #	Icon	Label	Routes To
1	Declining arrow in circle	Nobody can find my brand	/services/seo-digital-presence
2	Eye with slash through it	My brand looks like everyone else	/services/branding
3	Empty speech bubble	My social media isn't working	/services/social-media
4	Shopping cart with X	Visitors come but don't convert	/services/performance-marketing
5	Closed book with question mark	Nobody knows my story	/services/content-creation
6	Rocket with question mark	I'm a startup, I need everything	/services/startup-growth
Each card: thin black border, white background. Hover: border turns yellow, scale 1.04x, icon wiggles ±5deg, 200ms. Keyboard accessible (tab + enter).
Stage 5 — The Owl Flies (On Card Selection)
•Selected card: yellow background flash, 200ms
•Other cards: fade + shrink (scale 0.8, opacity 0, 300ms, staggered)
•Owl reacts: head tilts, opens notepad, jot animation (500ms)
•Contextual speech bubble appears based on selection (see lines below)
Contextual Owl responses per card:
Card	Owl Says
Card 1 — Visibility	"Ah. You're invisible. Let's fix that."
Card 2 — Branding	"Generic is the enemy. Let me show you what bold looks like."
Card 3 — Social	"Social without strategy is just noise. Follow me."
Card 4 — Conversion	"Traffic without conversion is torture. I know exactly why."
Card 5 — Content	"Every brand has a story. Yours just hasn't been told yet."
Card 6 — Startup	"A startup with no direction is a plane without a runway. Let's build one."
After 1.5s: Owl lifts off perch (bounce up 20px, then arc upward). Yellow streak trail drawn across canvas (SVG path animation). Canvas performs horizontal page wipe — owl flies across screen, canvas slides left (x: 0 → -100vw, 500ms). Target page slides in from right (x: 100vw → 0, 500ms). Total transition: 800ms. Easing: cubic-bezier(0.76, 0, 0.24, 1).
Prefetch target page on card hover. SKIP link: top-right corner, 'Skip intro →', routes to homepage immediately.


4. Full Site Architecture
Route	Page / Section
/	Homepage (Hero, Problem, Services, Observations, Work, Why AOWL, Testimonials, Contact)
/about	About (Story, Mission/Vision/Values, Philosophy)
/services/branding	Service: Brand Identity Design
/services/creative-campaigns	Service: Creative Campaigns
/services/social-media	Service: Social Media
/services/performance-marketing	Service: Performance Marketing
/services/content-creation	Service: Content Creation
/services/website-design	Service: Website Design
/services/startup-growth	Service: Startup Growth Strategy
/work	Case Studies Index (filterable)
/work/[slug]	Individual Case Study
/notebook	Blog Index — The Owl's Notebook
/notebook/[slug]	Individual Blog Post
/contact	Dedicated Contact Page


5. Page-by-Page Requirements
5.1 Homepage
Hero Section
•Full viewport height, 60/40 split desktop, single column mobile
•Eyebrow: 'THE CREATIVE LAB THAT SEES DIFFERENTLY' (small caps)
•H1: 'We See Things You Miss.' — 'Miss.' in yellow with hand-drawn underline SVG animation
•Subheadline: 'Marketing, branding and growth strategies for businesses tired of boring ideas.'
•CTAs: 'Book a Discovery Call' (primary, Calendly) + 'View Our Work' (secondary, /work)
•Social proof: 'Trusted by 20+ brands across India' + grayscale brand logos
•Right column: Professor Owl + floating comic callouts + line-art cityscape background
•Callouts: 'BORING AD HERE', 'MISSED OPPORTUNITY', 'UNTAPPED AUDIENCE', 'HIDDEN GROWTH'
•Callouts float with gentle parallax on mouse move
The Problem Section
•Title: 'Most Marketing Looks The Same.'
•4 comic panels (side by side desktop, stacked mobile) with black borders, captions below
Panel	Illustration	Caption
1	Brand throwing money into 'MARKETING' machine	"Brand spends money."
2	Same brand posting into void labeled 'THE INTERNET'	"Brand posts content."
3	Crowd walking past, nobody looking at brand	"Nobody cares."
4	AOWL Owl swooping in with spotlight	"Then AOWL enters."
•Panels reveal on scroll: slide up + fade in, 150ms stagger
•After panels: yellow background band with text — 'There's a better way. You just haven't seen it yet.'
Services Section
•Title: 'What We Do' / Subtitle: 'Every service is a story with a beginning, a problem, and a resolution.'
•3-column grid desktop, 2-column tablet, 1-column mobile
•Each card styled as comic book cover: top strip, icon, title, one-liner
•Hover: translateY -8px, yellow border, owl icon appears in corner
Service	One-Liner
Branding	"Your brand should walk into a room and be remembered."
Creative Campaigns	"Campaigns that don't just run. They haunt."
Social Media	"Not more posts. Better conversations."
Performance Marketing	"Every rupee should work. Here's how we make it."
Content Creation	"Words and visuals that make people stop scrolling."
Website Design	"Your website is your best salesperson. Is it doing its job?"
Startup Growth	"From zero to noticed. We map the whole journey."
Owl's Observations Section
•Title: 'The Owl's Observations' | Cork board background with paper texture
•5 insight cards styled as rotated sticky notes (-2 to +3 deg random rotation)
•'People don't buy products. They buy stories.'
•'Reach without relevance is useless.'
•'Every brand has a hidden advantage. Most never find it.'
•'Your competitors are boring. That's your opportunity.'
•'The best marketing doesn't feel like marketing.'
•Scroll animation: pin appearance with scale 0.5 → 1, spring easing
Featured Work Section
•Title: 'Work That Did Something.' / Subtitle: 'Not just pretty. Purposeful.'
•3 case study cards, full-bleed background, overlay with: client name, industry, result stat, badge
•Hover: overlay darkens, 'View Case Study →' appears
Why AOWL Section
•Title: 'Not Another Agency.'
•Two-column comparison: left (Others) in muted gray, right (AOWL) in high-contrast black+yellow
•Dividing line = Owl silhouette SVG
•Scroll animation: left desaturates further, right brightens on enter
Testimonials Section
•Title: 'Brands That Saw The Difference.'
•Horizontal scroll carousel desktop / swipeable mobile
•Each testimonial = comic speech bubble SVG shape + quote + avatar + name/company
Contact CTA Band
•Headline: 'Let's Build Something Worth Noticing.'
•Inline form: Name, Company, Phone, Email, Project Requirement (dropdown)
•Submit CTA: 'Start the Conversation →'
•Below form: WhatsApp chat link + Calendly booking link
5.2 Service Pages — Template (All 7 Pages)
⚠ Every service page MUST follow this exact 5-section structure. Do not deviate.
Section #	Name	Content
1	Hero	Service H1 + Owl speech bubble one-liner + 2-3 sentence description + CTA
2	The Problem	3-panel comic strip showing the specific pain point this service solves
3	Our Approach	4-step process: Discover → Diagnose → Design → Deploy (timeline layout)
4	What You Get	Deliverables as comic-style cards: name + description
5	CTA	Full-width band: 'Ready to [outcome]?' + Book a Free Discovery Call button
5.3 Case Study Page Template
Chapter	Content
Cover	Project name, client, industry, tags, hero visual
Chapter 1: The Problem	What the client came with — their challenge in their words
Chapter 2: The Insight	What AOWL spotted that others missed — the key strategic observation
Chapter 3: The Solution	What was built/executed — the creative and strategic work
Chapter 4: The Result	Metrics, outcomes, measurable impact
Owl's Final Note	A quote from AOWL about what made this project significant


6. Visual Design System
⚠ Extract exact yellow and red hex values from the provided logo file before writing any CSS. Do not guess.
6.1 Color Palette
CSS Variable	Value	Usage
--color-black	#0A0A0A	Primary text, borders, outlines
--color-white	#FAFAFA	Backgrounds, card fills
--color-yellow	Extract from logo	Primary accent, CTA backgrounds, highlights
--color-red	Extract from logo	Emphasis, error states, accent on dark
--color-gray-dark	#2D2D2D	Secondary text
--color-gray-mid	#8A8A8A	Captions, metadata
--color-gray-light	#F0F0F0	Section backgrounds, dividers
--color-paper	#FFFDF5	Cork board, notebook section backgrounds
Color distribution rule: 85% Black/White/Gray, 15% Yellow and Red. Never use yellow and red together in equal weight.
6.2 Typography
⚠ Do not use Inter, Roboto, or any generic system font as primary type.
Role	Font	Weight	Size Range
Display / H1	Syne	800	56–96px
Headings H2–H3	Syne	700	32–48px
Body	Manrope	400/500	16–20px
Comic captions	Kalam or Patrick Hand	400	14–18px
Labels / UI	Manrope	600	11–14px
Owl speech	Kalam	400 italic	16–20px
6.3 Illustration Style Rules
•Line weight: 2.5–3px black stroke, no anti-aliasing softness
•Fill: flat color only — no gradients, no shadows on fill
•Palette: black, white, yellow (brand), red (brand), light gray only
•Characters: simplified anatomy, expressive faces, large eyes
•Format: all illustrations as SVG, optimized with SVGO, max 60KB per file


7. Mascot & Character System
7.1 Professor Owl — Character Description
•Medium-sized owl, upright bipedal posture
•Small round wire-frame spectacles, circular lenses
•White/cream body feathers with yellow-tipped wings
•Dark gray/black feather patterns on head and back
•Large expressive eyes (left eye slightly squinted = thinking mode)
•Small notepad tucked under left wing
•No clothing — keep it mascot/character, not costume
•Talons visible and expressive — used for pointing and gesturing
7.2 Required Owl Emotional States
State Name	Description	Where Used
owl-neutral	Relaxed, perched, observing	Hero section, section accents
owl-thinking	Head tilted, talon on chin, eyebrow raised	Problem sections, observations
owl-writing	Hunched over notepad, scribbling	Blog header, case studies
owl-flying	Wings spread, upward arc, eyes forward	Intro sequence transition
owl-pointing	One talon extended forward, direct gaze	CTA sections, callouts
owl-surprised	Eyes wide, feathers puffed	Stats reveals, unexpected insights
owl-smug	Slight smile, spectacles glinting	'Why AOWL' section
7.3 Owl Sizing Guide
Context	Size
Hero section	400px wide SVG
Section accents	80–120px wide
In-text references	32–48px
Intro sequence	200px wide (animated)


8. Animation & Motion Specifications
Framework: Framer Motion (React). Use LazyMotion + domAnimation for bundle optimization.
Global Motion Principles
•Default easing: cubic-bezier(0.16, 1, 0.3, 1) (expo out) unless specified
•Default duration: 400ms for UI interactions, 600ms for page-level
•Never animate more than 3 elements simultaneously
•REQUIRED: Honor prefers-reduced-motion — provide non-animated fallbacks for all animations
8.1 Intro Sequence Timing
Time	Event	Duration
0ms	Black canvas fades in	500ms
500ms	Stressed person slides in from left (spring)	600ms
1500ms	Papers scatter (6 papers, 50ms stagger)	400ms
3000ms	Owl flies in from top-right (arc path)	800ms
3800ms	Owl lands on perch (bounce settle)	300ms
4200ms	Speech bubble appears (scale from 0)	300ms
4500ms	Typewriter text begins (40ms/char)	~2000ms
7000ms	MCP panel slides up (spring)	500ms
7100ms+	Cards appear with 100ms stagger each	700ms total
8.2 Scroll Animations
Element	Animation
Section headings	Slide up 24px + fade in
Comic panels	Slide up 32px + fade in, stagger 150ms
Service cards	Scale from 0.95 + fade in, stagger 80ms
Stats	Count-up number animation (once in viewport)
Images	Fade in + scale 1.02 → 1.0


9. Component Architecture
Required Components (TypeScript + React)
•/components/mascot/OwlCharacter.tsx — animated owl, state prop for emotional state
•/components/mascot/SpeechBubble.tsx — reusable speech bubble, typewriter option
•/components/mascot/ComicPanel.tsx — panel wrapper with variant prop
•/components/intro/IntroSequence.tsx — full intro orchestrator
•/components/intro/StressedPerson.tsx — animated stressed character
•/components/intro/MCPPanel.tsx — choice panel with cards
•/components/intro/MCPCard.tsx — individual choice card
•/components/ui/Button.tsx — primary, secondary, ghost variants
•/components/ui/ComicCard.tsx — service/feature card
•/components/ui/PinNote.tsx — rotated sticky note
•/components/ui/TestimonialBubble.tsx — speech bubble testimonial
•/components/ui/CaseStudyCard.tsx — work portfolio card
•/components/ui/PanelStrip.tsx — 4-panel comic strip
•/components/layout/Navbar.tsx, Footer.tsx, PageWrapper.tsx
•/components/forms/ContactForm.tsx


10. Navigation System
Desktop Navbar
•Fixed top, full width, white with 1px black border-bottom
•Scroll > 100px: backdrop blur, height reduces 80px → 60px (200ms transition)
•Left: AOWL logo → /
•Center: Work | Services | About | Notebook
•Right: 'Book a Call' button — yellow background, primary CTA
Services Mega-Menu
•2-column grid of all 7 services with icon + name + one-liner
•Right column: 'Not sure where to start?' → mini 3-choice MCP quiz
Mobile Navbar
•Hamburger → animated to X on open
•Full-screen overlay menu, links stacked vertically
•Owl illustration watermark in background (10% opacity)


11. Lead Generation & Integrations
Calendly
•Integration: popup widget (not inline embed)
•Trigger: 'Book a Discovery Call' button throughout site
•Popup size: centered modal 600×700px
•Calendar ID: [CLIENT TO PROVIDE]
WhatsApp
•Floating button: bottom-right corner, always visible on all pages
•Pre-filled message: 'Hi AOWL! I found your website and I'd like to discuss my brand.'
•Phone number: [CLIENT TO PROVIDE]
•Animation: pulse ring effect, 2s interval
Contact Form
•Next.js API route → Resend for email delivery
•Fields: Name, Company, Phone, Email, Project Requirement (dropdown)
•Auto-reply confirmation email to submitter
•Honeypot field for spam prevention
Optional Lead Magnet
•'The Owl's Growth Checklist' — downloadable PDF
•Trigger: exit-intent popup OR blog sidebar CTA
•Collect: Name + Email


12. Performance Requirements
Metric	Target
Lighthouse Score (all categories)	90+
LCP (Largest Contentful Paint)	< 2.5s
INP (Interaction to Next Paint)	< 100ms
CLS (Cumulative Layout Shift)	< 0.1
FCP (First Contentful Paint)	< 1.8s
Total Page Weight (homepage)	< 1.5MB
Time to Interactive	< 3s
Optimization Rules
•All images: WebP format via next/image with lazy loading
•SVG illustrations: inline SVG for above-fold, external for below-fold
•Fonts: next/font/google — do NOT use CDN link tags
•Intro sequence: defer non-critical animations until window.load
•CMS: ISR with 60s revalidation
•Bundle: LazyMotion + domAnimation for Framer Motion


13. SEO Requirements
Schema Markup
Page Type	Schema
Homepage	Organization + WebSite + SiteNavigationElement
Service pages	Service under Organization
Blog posts	BlogPosting with author, datePublished, headline
Case studies	CreativeWork
Target Keywords
•Creative Marketing Agency India
•Branding Agency Odisha
•Digital Marketing Agency Bhubaneswar
•Startup Marketing Agency India
•Brand Strategy Agency
•Social Media Marketing Agency Odisha


14. Tech Stack (Non-Negotiable)
Layer	Technology	Notes
Framework	Next.js 14+ (App Router)	Required
Language	TypeScript	Strict mode
Styling	Tailwind CSS + CSS Variables	No CSS-in-JS
Animation	Framer Motion (LazyMotion)	Required
CMS	Sanity v3	Blog + case studies
Hosting	Vercel	With edge functions
Forms	React Hook Form + Zod	Validation required
Email	Resend	Transactional
Analytics	Vercel Analytics	Privacy-friendly
Images	next/image	Required for optimization
Do NOT Use
•Three.js or any WebGL library
•Heavy Lottie animations (limit to critical micro-interactions only)
•Video backgrounds
•jQuery
•CSS animation libraries other than Framer Motion


15. Asset Inventory
Assets Provided by Client
☐Logo file: aowl-logo.png ✅ (uploaded)
WhatsApp business number — [CLIENT TO PROVIDE]
☐Resend API key — [CLIENT TO PROVIDE]
☐Case study content (text + images) — [CLIENT TO PROVIDE]
☐Testimonials (text + client photos) — [CLIENT TO PROVIDE]


16. Asset usage (images are already generated and kept in the aowl folder use them accordingly)
⚠ Use these prompts in Google Gemini (Imagen 3 or Gemini Flash with image generation). Copy prompts exactly as written. Do not paraphrase or shorten them.
Prompt 1 — Professor Owl (Neutral State)
A 2D vector illustration of an owl character for a creative marketing agency. The owl is upright, bipedal, with a friendly but intelligent expression. It wears small round wire-frame spectacles. Its feathers are white/cream with black outline detailing and subtle yellow-tipped wings. It holds a small notepad tucked under one wing. The art style is: flat illustration, black outlines (2.5-3px weight), no gradients, comic book aesthetic but not childish, similar to a premium graphic novel character. The character is on a pure white background. Colors: black, white, cream, and warm yellow accent (#FFD600 approximate). No background. No shadows beneath character. Front-facing pose. Confident, knowing expression. Square canvas 800x800px. Style reference: modern editorial illustration, startup mascot, not cartoon.
Prompt 2 — Professor Owl (Flying Pose)
A 2D vector illustration of the same owl character (round spectacles, cream/white feathers, yellow-tipped wings, notepad in talon) in a dynamic flying pose. Wings fully spread upward, body angled slightly forward in an upward arc trajectory. Eyes look forward with determination. Spectacles slightly tilted from wind effect. Notepad tucked securely under talon. Art style: flat illustration, black outlines, no gradients, premium comic book look. White background. Colors: black, white, cream, warm yellow accent only. 800x800px canvas. No motion blur. Clean, precise lines. Mascot quality.
Prompt 3 — Stressed Person (Intro Scene)
A 2D flat illustration of a gender-neutral cartoon person sitting at a messy desk, visibly stressed. Simplified, generic appearance (no detailed facial features, expressive body language only). Hunched over, both hands on head, hair disheveled with small radiating stress lines (comic-style indicator). Desk: open laptop showing downward-trending graph, scattered papers, coffee cup on its side. Style: flat illustration, black outlines, comic book aesthetic, no gradients. Colors: black, white, mid-gray, laptop screen has small red downward arrow. White background. 1000x800px horizontal canvas. Character occupies left 60% of frame.
Prompt 4 — Hero Cityscape Background
A minimal 2D line-art illustration of a city skyline at night. Buildings are simplified geometric shapes with rectangular windows and flat rooftops. Some windows lit (small white rectangles), some dark. Style: very minimal, black outlines only on white background, line weight 1-1.5px, no fill colors except sparse window fills in pale yellow. Some buildings have empty billboard rectangles suggesting advertising space. Background layer comic book feel — atmospheric, not detailed. Wide format 1600x600px. Skyline centered horizontally with empty white space above it.
Prompt 5 — Homepage 4-Panel Comic Strip
A horizontal 4-panel comic strip illustration. 1200x400px. Equal-width panels with thick black dividers (3px). Panel numbers 1-4 in top-left of each panel (small black box, white text). Panel 1: cartoon person throwing money into a machine labeled 'MARKETING'. Panel 2: same person posting into a monitor labeled 'THE INTERNET' with posts disappearing into noise. Panel 3: crowd walking past brand billboard, nobody looking. Panel 4: large confident owl (spectacles, cream feathers, yellow wing tips) swooping in from right with spotlight illuminating 'OPPORTUNITY'. Flat illustration, black outlines, black/white/gray/warm yellow only. Caption band at bottom of each panel (40px white band with black border top).
Prompt 6 — Cork Board Background
A flat 2D illustration of a cork board surface texture. Warm tan/beige base (#D4A96A approximate), subtle darker dot pattern suggesting cork grain, slight color variations for natural feel. No wooden frame. Fill entire 1600x900px canvas. Flat illustration style (not photorealistic). Will be used as a section background with elements placed on top.
Prompt 7 — Blog Header (Owl's Notebook)
A 2D flat illustration of the AOWL owl mascot (round spectacles, cream/white feathers, yellow-tipped wings) sitting at a small desk writing in a large open notebook. Notebook pages show sketched text lines and small diagrams (generic, unreadable). Ink drops around pen nib. Owl focused, slightly hunched, pen in one talon. Simple wooden desk, small ink bottle beside notebook. Art style: flat illustration, black outlines, no gradients, editorial comic book. Colors: black, white, cream, warm yellow, single red ink bottle cap accent. White background. 1200x500px horizontal. Owl occupies right 35% of frame.
Prompt 8 — OG/Social Share Image Template
A social media preview image (1200x630px). Layout: black background (90%) with bright yellow (#FFD600) vertical accent stripe on right edge (~80px wide). Left side content area with white text placeholder area for titles. AOWL logo placeholder (80x80px white box) in top-left. Right side: AOWL owl mascot silhouette in yellow with black outline details, positioned at right edge overlapping the yellow stripe, in pointing pose. Style: high contrast, premium, minimal. Black, white, and brand yellow only. Flat illustration, no textures, no gradients. Left content area kept clean.


17. Developer Handoff Notes — Critical Rules
⚠ READ ALL RULES BEFORE BEGINNING BUILD. NONE ARE OPTIONAL.
1.EXTRACT LOGO COLORS FIRST. Before writing a single line of CSS, open aowl-logo.png, pick exact yellow and red hex values, set as CSS variables. Do not guess.
2.THE INTRO SEQUENCE IS NON-NEGOTIABLE. The MCP choice flow is the central differentiator. Build exactly as specified in Section 3.
3.EVERY SERVICE PAGE MUST EXIST. All 7 service pages must be built, even with placeholder content. Do not create a single listing page.
4.MOBILE FIRST. Design and build in 375px viewport first, then expand. All comic panels must be readable on mobile.
5.NO ASSUMPTIONS ON CONTENT. Where marked [CLIENT TO PROVIDE] or [TBD], use [PLACEHOLDER: description] format only.
6.FONTS: Use next/font/google. Never use CDN link tags for fonts.
7.ACCESSIBILITY: All interactive elements must have aria-labels. Color is never the sole indicator of state. Keyboard nav required throughout intro MCP panel.
8.PREFERS-REDUCED-MOTION: Required. Provide non-animated fallbacks for all animations.
Required Environment Variables
Variable	Value
NEXT_PUBLIC_SITE_URL	[e.g., https://aowl.in]
CALENDLY_URL	[Client to provide]
WHATSAPP_NUMBER	[Client to provide with country code]
RESEND_API_KEY	[Client to provide]
NEXT_PUBLIC_SANITY_PROJECT_ID	[Client to provide]
NEXT_PUBLIC_SANITY_DATASET	production
NEXT_PUBLIC_POSTHOG_KEY	[Client to provide]
Pre-Launch Checklist
☐Lighthouse score ≥ 90 on mobile
☐Custom 404 page with Owl character + 'Even I can't find this page'
☐Sitemap generated and submitted via next-sitemap
☐OG images rendering correctly (test with opengraph.xyz)
☐Calendly popup tested on desktop and mobile
☐WhatsApp floating button working on mobile
☐Contact form submitting and sending confirmation email
☐Intro sequence skip button working
☐prefers-reduced-motion respected across all animations
☐All 7 service pages routing correctly from MCP intro cards
☐sessionStorage intro logic tested (skip on revisit, show on first)

END OF AOWL PROJECT REQUIREMENTS DOCUMENT v1.0
Prepared for Antigravity Development Team | All specifications are final.