import {
  BarChart3,
  CalendarDays,
  Camera,
  Clapperboard,
  Megaphone,
  PenTool,
  PlaySquare,
  Sparkles,
  UserRound,
  Video,
} from "lucide-react";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const services = [
  {
    title: "Social Media Strategy",
    icon: Megaphone,
    copy: "Positioning, audience insight, content pillars, campaign direction, and monthly growth priorities.",
    features: ["Brand audit", "Audience mapping", "Campaign direction", "Monthly strategy"],
  },
  {
    title: "Content Planning",
    icon: CalendarDays,
    copy: "Calendars, scripts, captions, visual references, and production plans that keep content consistent.",
    features: ["Content calendars", "Hooks and scripts", "Caption systems", "Shoot lists"],
  },
  {
    title: "Instagram Management",
    icon: BarChart3,
    copy: "Profile optimization, feed planning, publishing support, highlights, and performance-led improvements.",
    features: ["Feed planning", "Story direction", "Publishing support", "Profile hygiene"],
  },
  {
    title: "Reels Production",
    icon: PlaySquare,
    copy: "Short-form concepts, filming, editing, subtitles, hooks, and platform-ready export versions.",
    features: ["Reel ideas", "Shoot direction", "Subtitles", "Motion edits"],
  },
  {
    title: "Video Production",
    icon: Video,
    copy: "Brand films, explainers, testimonials, event recaps, and campaign videos with premium polish.",
    features: ["Brand films", "Founder videos", "Testimonials", "Campaign edits"],
  },
  {
    title: "Personal Branding",
    icon: UserRound,
    copy: "Founder-led content systems that make expertise visible and build trust before a sales call.",
    features: ["Founder strategy", "Talking points", "Authority reels", "Thought leadership"],
  },
  {
    title: "Event Coverage",
    icon: Camera,
    copy: "On-ground capture, highlight reels, story assets, sponsor recaps, and fast-turn social edits.",
    features: ["Shot planning", "Live coverage", "Recap edits", "Story assets"],
  },
  {
    title: "Content Marketing",
    icon: PenTool,
    copy: "Proof-led educational content, offers, lead magnets, and repeatable campaigns for customer action.",
    features: ["Proof content", "Lead magnets", "Offer campaigns", "Content funnels"],
  },
];

export const portfolioItems = [
  {
    title: "Menu Story Reels",
    category: "Hospitality",
    type: "Reels",
    image: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=1200&q=85",
    description: "Short-form content system for a cafe launch with menu close-ups, staff moments, and offer-led edits.",
  },
  {
    title: "Founder Authority Series",
    category: "Founder Brand",
    type: "Personal Branding",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    description: "Talking-head reels and carousels designed to turn expertise into customer trust.",
  },
  {
    title: "Launch Recap Campaign",
    category: "Events",
    type: "Video",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=85",
    description: "Event coverage transformed into reels, stories, sponsor assets, and a highlight film.",
  },
  {
    title: "Clinic Trust Refresh",
    category: "Healthcare",
    type: "Social",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=85",
    description: "Educational reels and profile cleanup for a service business with high trust requirements.",
  },
  {
    title: "Retail Brand Grid",
    category: "Retail",
    type: "Posts",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85",
    description: "A premium visual feed system with product storytelling, social proof, and offers.",
  },
  {
    title: "Content Command Center",
    category: "Strategy",
    type: "Planning",
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1200&q=85",
    description: "Monthly planning workflow for scripts, captions, references, shoots, and distribution.",
  },
];

export const caseStudies = [
  {
    client: "Hospitality Launch",
    metric: "3.4x",
    label: "increase in profile actions",
    challenge: "The business had strong in-person appeal but a quiet profile with no launch rhythm.",
    solution: "Influx created a menu-first reel series, shoot plan, launch offers, and a polished grid.",
    results: ["18 launch assets", "3.4x profile actions", "Repeatable monthly content pillars"],
  },
  {
    client: "Clinic Trust System",
    metric: "+68%",
    label: "more inquiry intent",
    challenge: "Visitors needed more clarity before contacting the clinic.",
    solution: "Doctor-led reels, educational carousels, service explainers, and profile restructuring.",
    results: ["Sharper service clarity", "+68% profile actions", "Consistent trust-building posts"],
  },
  {
    client: "Event Recap Engine",
    metric: "24h",
    label: "first edit turnaround",
    challenge: "A single event needed to create momentum for the full week after launch.",
    solution: "Shot list, on-ground capture, story assets, highlight reels, and sponsor recap edits.",
    results: ["Same-day stories", "6 short-form videos", "Sponsor-ready recap assets"],
  },
];

export const testimonials = [
  {
    quote:
      "Influx gave our Instagram the polish customers expected from our physical space. The planning changed how we launch offers.",
    person: "Retail founder",
    role: "Delhi",
  },
  {
    quote:
      "Our reels finally looked intentional. The team understood how to make service content feel simple and premium.",
    person: "Clinic owner",
    role: "Healthcare",
  },
  {
    quote:
      "They turned one event into a week of useful content. Fast edits, clean design, and a calm process.",
    person: "Event partner",
    role: "Launch campaign",
  },
];

export const faqs = [
  {
    question: "Do you work with early-stage small businesses?",
    answer:
      "Yes. The workflow is built for small teams that need professional content without hiring a full in-house creative department.",
  },
  {
    question: "Can you handle shoots and posting?",
    answer:
      "Yes. Depending on the package, Influx can plan, shoot, edit, design, and support Instagram publishing.",
  },
  {
    question: "How quickly can we start?",
    answer:
      "Most projects begin with a discovery call, audit, and first-month plan before production is scheduled.",
  },
  {
    question: "Can this connect to Instagram and Calendly?",
    answer:
      "Yes. The site includes dedicated placeholders for live Instagram feed and Calendly embeds once those account links are available.",
  },
];

export const process = [
  ["Discover", "Audit the brand, offer, audience, competitors, and trust gaps."],
  ["Plan", "Create content pillars, scripts, visuals, calendars, and shot lists."],
  ["Produce", "Shoot, edit, design, caption, and package platform-ready assets."],
  ["Grow", "Use performance signals to improve hooks, offers, timing, and formats."],
];

export const iconLinks = [
  { label: "Strategy", icon: Sparkles },
  { label: "Reels", icon: Clapperboard },
  { label: "Video", icon: Video },
];
