import { Camera, HeartHandshake, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { MagneticButton, Reveal } from "../components/Motion";
import SectionHeader from "../components/SectionHeader";

export default function About() {
  const values: Array<[LucideIcon, string, string]> = [
    [Sparkles, "Clarity first", "Every piece of content should make the business easier to understand."],
    [Camera, "Motion matters", "Short-form video, events, and founder-led content help customers feel the brand."],
    [HeartHandshake, "Systems scale", "A repeatable process keeps content consistent even when the business is busy."],
  ];

  return (
    <main>
      <section className="container-shell py-20 md:py-28">
        <Reveal>
          <span className="eyebrow">About Influx Studio</span>
          <h1 className="heading-xl max-w-5xl">A creative social media studio built for small business momentum.</h1>
          <p className="lead mt-6">
            Influx Studio helps businesses grow their online presence through strategic social media marketing
            campaigns, content creation, reels, posts, and video production.
          </p>
        </Reveal>
      </section>

      <section className="section pt-0">
        <div className="container-shell grid gap-8 lg:grid-cols-[1fr_.95fr] lg:items-center">
          <Reveal>
            <div className="min-h-[540px] rounded-lg border border-white/15 bg-[linear-gradient(180deg,rgba(0,0,0,.08),rgba(0,0,0,.72)),url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1300&q=85')] bg-cover bg-center" />
          </Reveal>
          <Reveal>
            <h2 className="heading-lg">We make social media easier to run and harder to ignore.</h2>
            <p className="mt-6 leading-8 text-slate-300">
              Based in Malviya Nagar, New Delhi, Influx Studio works with businesses that need more than random posts.
              We bring strategy, visual direction, production, and editing together so the brand feels consistent
              everywhere a customer checks.
            </p>
            <p className="mt-4 leading-8 text-slate-400">
              The studio voice is practical, fast-moving, and brand-aware: content should be beautiful, but it should
              also help people understand what you do and why they should trust you.
            </p>
            <div className="mt-8">
              <MagneticButton href="/contact" primary>
                Work With Us
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeader eyebrow="Values" title="Creative standards with business discipline." />
          <div className="grid gap-4 md:grid-cols-3">
            {values.map(([Icon, title, copy]) => (
              <Reveal key={title}>
                <article className="glass card-hover h-full p-6">
                  <Icon className="mb-5 text-cyanGlow" size={30} />
                  <h2 className="text-2xl font-black">{title}</h2>
                  <p className="mt-4 leading-7 text-slate-400">{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
