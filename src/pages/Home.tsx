import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Play, TrendingUp } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { MagneticButton, Reveal } from "../components/Motion";
import { caseStudies, faqs, portfolioItems, process, services, testimonials } from "../data/site";

function HeroPhone() {
  return (
    <Reveal delay={0.15}>
      <div className="relative mx-auto min-h-[560px] max-w-md">
        <motion.div
          animate={{ y: [0, -16, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="glass absolute left-0 top-16 z-10 w-40 p-4"
        >
          <strong className="block text-2xl">+68%</strong>
          <span className="text-xs text-slate-400">profile actions after refresh</span>
        </motion.div>
        <motion.div
          animate={{ y: [0, 14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="glass absolute bottom-16 right-0 z-10 w-40 p-4"
        >
          <strong className="block text-2xl">24h</strong>
          <span className="text-xs text-slate-400">event edits ready to post</span>
        </motion.div>
        <div className="absolute inset-x-8 top-0 h-[540px] rounded-[2.2rem] border border-white/20 bg-gradient-to-br from-slate-900 to-black p-3 shadow-glow md:inset-x-12">
          <div className="relative h-full overflow-hidden rounded-[1.7rem] bg-[linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.82)),url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85')] bg-cover bg-center">
            <div className="absolute inset-x-5 bottom-6">
              <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink">
                <Play size={18} fill="currentColor" />
              </span>
              <h3 className="font-display text-3xl font-black">Reels that look like your brand grew up.</h3>
              <p className="mt-3 text-sm leading-6 text-slate-200">
                Hooks, edits, captions, and production systems built for small business trust.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Home() {
  return (
    <main>
      <section className="container-shell grid min-h-[calc(100svh-76px)] items-center gap-10 py-14 lg:grid-cols-[1.04fr_.86fr]">
        <Reveal>
          <span className="eyebrow">
            <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(57,255,156,.8)]" />
            Culture in Motion
          </span>
          <h1 className="heading-xl max-w-5xl">Build a Professional Online Presence That Customers Trust</h1>
          <p className="lead mt-6">
            Strategy. Content. Production. Helping small businesses grow through impactful content and professional
            branding.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticButton href="/contact" primary>
              Book a Discovery Call <ArrowRight className="ml-2" size={18} />
            </MagneticButton>
            <MagneticButton href="/portfolio">View Our Work</MagneticButton>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-3">
            {[
              ["120+", "content pieces planned monthly"],
              ["35+", "brand shoots and events covered"],
              ["4x", "stronger content consistency"],
            ].map(([number, label]) => (
              <div key={label} className="glass p-4">
                <strong className="block text-2xl md:text-3xl">{number}</strong>
                <span className="text-xs leading-5 text-slate-400">{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <HeroPhone />
      </section>

      <section className="section">
        <div className="container-shell">
          <Reveal>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
              {["Cafes", "Clinics", "Founders", "Events", "Retail"].map((item) => (
                <div key={item} className="glass grid min-h-20 place-items-center font-extrabold text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Problems We Solve"
            title="Your business is real. Your online presence should feel real too."
            copy="Influx replaces scattered posting with a content engine: clear positioning, consistent shoots, edited reels, sharper design, and a calendar your team can follow."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["Inconsistent content", "Repeatable monthly themes, formats, and posting rhythms."],
              ["Unclear brand trust", "A profile that looks professional, current, and easy to understand."],
              ["No production system", "Shoot planning, reels, posts, captions, edits, and support from one workflow."],
            ].map(([title, copy], index) => (
              <Reveal key={title} delay={index * 0.06}>
                <article className="glass card-hover min-h-56 p-6">
                  <div className="mb-6 text-sm font-black text-cyanGlow">0{index + 1}</div>
                  <h3 className="text-xl font-black">{title}</h3>
                  <p className="mt-4 leading-7 text-slate-400">{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Services"
            title="Strategy, content, and production under one roof."
            action={<MagneticButton href="/services">Explore Services</MagneticButton>}
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.035}>
                <article className="glass card-hover h-full p-6">
                  <service.icon className="mb-5 text-cyanGlow" size={30} />
                  <h3 className="text-xl font-black">{service.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-slate-400">{service.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeader eyebrow="Our Process" title="A calm production rhythm for busy businesses." />
          <div className="grid gap-4 md:grid-cols-4">
            {process.map(([title, copy], index) => (
              <Reveal key={title} delay={index * 0.08}>
                <article className="glass min-h-64 p-6">
                  <span className="text-sm font-black text-cyanGlow">0{index + 1}</span>
                  <h3 className="mt-12 text-xl font-black">{title}</h3>
                  <p className="mt-4 leading-7 text-slate-400">{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Portfolio"
            title="Content that makes businesses easier to trust."
            action={<MagneticButton href="/portfolio">View Gallery</MagneticButton>}
          />
          <div className="grid gap-4 md:grid-cols-3">
            {portfolioItems.slice(0, 3).map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <article className="group relative min-h-[380px] overflow-hidden rounded-lg border border-white/15">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="mb-3 inline-flex rounded-full bg-electric/20 px-3 py-1 text-xs font-black text-cyan-100">
                      {item.category}
                    </span>
                    <h3 className="text-2xl font-black">{item.title}</h3>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell grid gap-8 lg:grid-cols-[.92fr_1.08fr] lg:items-center">
          <Reveal>
            <span className="eyebrow">Before / After</span>
            <h2 className="heading-lg">From random posts to a brand customers recognize.</h2>
            <p className="lead mt-5">
              The fastest credibility lift usually comes from consistency: sharper visuals, repeatable content
              pillars, visible founders, and proof-driven storytelling.
            </p>
            <div className="mt-8">
              <MagneticButton href="/case-studies" primary>
                See Case Studies
              </MagneticButton>
            </div>
          </Reveal>
          <Reveal>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="min-h-[360px] rounded-lg border border-white/15 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,.86)),url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85')] bg-cover bg-center p-5 flex flex-col justify-end">
                <span className="mb-3 w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-black">Before</span>
                <h3 className="text-2xl font-black">Scattered updates</h3>
                <p className="text-slate-300">Low clarity, mixed visuals, no content rhythm.</p>
              </div>
              <div className="min-h-[360px] rounded-lg border border-cyanGlow/35 bg-[linear-gradient(180deg,transparent,rgba(0,60,115,.88)),url('https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85')] bg-cover bg-center p-5 flex flex-col justify-end">
                <span className="mb-3 w-fit rounded-full bg-electric/25 px-3 py-1 text-xs font-black">After</span>
                <h3 className="text-2xl font-black">Professional system</h3>
                <p className="text-slate-200">Clear message, premium visuals, regular campaigns.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeader eyebrow="Results & Case Studies" title="Better content systems create better customer confidence." />
          <div className="grid gap-4 md:grid-cols-3">
            {caseStudies.map((study, index) => (
              <Reveal key={study.client} delay={index * 0.08}>
                <article className="glass card-hover min-h-80 p-6">
                  <span className="text-sm font-black text-cyanGlow">{study.client}</span>
                  <div className="my-6 font-display text-5xl font-black">{study.metric}</div>
                  <p className="text-slate-300">{study.label}</p>
                  <p className="mt-5 leading-7 text-slate-400">{study.solution}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeader eyebrow="Testimonials" title="Built for founders who need momentum." />
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.person} delay={index * 0.07}>
                <article className="glass h-full p-6">
                  <p className="text-lg leading-8 text-slate-100">"{testimonial.quote}"</p>
                  <div className="mt-8 flex items-center gap-3">
                    <div className="h-11 w-11 rounded-full bg-gradient-to-br from-electric to-cyanGlow" />
                    <div>
                      <strong>{testimonial.person}</strong>
                      <span className="block text-sm text-slate-400">{testimonial.role}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell grid gap-8 lg:grid-cols-[1fr_.95fr] lg:items-center">
          <Reveal>
            <div className="min-h-[520px] rounded-lg border border-white/15 bg-[linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.75)),url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=85')] bg-cover bg-center" />
          </Reveal>
          <Reveal>
            <span className="eyebrow">About Influx Studio</span>
            <h2 className="heading-lg">A social media studio for small businesses ready to look established.</h2>
            <p className="lead mt-5">
              Based in New Delhi, Influx Studio helps businesses grow their online presence through strategic social
              media marketing campaigns, content creation, and production.
            </p>
            <ul className="mt-7 grid gap-3 text-slate-300">
              {["Strategy-led content", "Premium video production", "Social media growth systems"].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="text-cyanGlow" size={20} /> {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeader eyebrow="FAQ" title="Good questions before we start." />
          <div className="grid gap-3">
            {faqs.map((faq) => (
              <Reveal key={faq.question}>
                <details className="glass p-5">
                  <summary className="cursor-pointer text-lg font-black">{faq.question}</summary>
                  <p className="mt-4 leading-7 text-slate-400">{faq.answer}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <Reveal>
            <div className="relative overflow-hidden rounded-lg border border-cyanGlow/30 bg-[linear-gradient(135deg,rgba(0,163,255,.22),rgba(255,255,255,.08)),url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1500&q=85')] bg-cover bg-center p-8 md:p-16">
              <div className="absolute inset-0 bg-black/55" />
              <div className="relative max-w-3xl">
                <span className="eyebrow">Ready when you are</span>
                <h2 className="heading-lg">Let your online presence match the quality of your business.</h2>
                <p className="lead mt-5">
                  Book a discovery call and we will map the fastest path to a sharper, more consistent content system.
                </p>
                <div className="mt-8">
                  <MagneticButton href="/contact" primary>
                    Book a Discovery Call <TrendingUp className="ml-2" size={18} />
                  </MagneticButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
