import { ArrowRight, Check } from "lucide-react";
import { MagneticButton, Reveal } from "../components/Motion";
import SectionHeader from "../components/SectionHeader";
import { services } from "../data/site";

export default function Services() {
  return (
    <main>
      <section className="container-shell py-20 md:py-28">
        <Reveal>
          <span className="eyebrow">Services</span>
          <h1 className="heading-xl max-w-5xl">Everything your brand needs to look alive online.</h1>
          <p className="lead mt-6">
            Strategy, planning, production, editing, design, and management in one modern content workflow for small
            businesses.
          </p>
        </Reveal>
      </section>

      <section className="section pt-0">
        <div className="container-shell grid gap-4 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.04}>
              <article className="glass card-hover h-full p-6 md:p-8">
                <service.icon className="mb-6 text-cyanGlow" size={34} />
                <h2 className="font-display text-3xl font-black">{service.title}</h2>
                <p className="mt-4 leading-7 text-slate-400">{service.copy}</p>
                <ul className="mt-7 grid gap-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-slate-200">
                      <Check className="text-cyanGlow" size={18} /> {feature}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeader eyebrow="Packages" title="Pick the operating rhythm that fits your business." />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["Presence Setup", "Profile refresh, strategy foundation, content pillars, starter templates, and first campaign plan."],
              ["Monthly Content Engine", "Planning, shoots, reels, posts, captions, and regular Instagram support for consistent visibility."],
              ["Campaign Production", "Focused production for launches, events, offers, founders, and seasonal campaigns."],
            ].map(([title, copy], index) => (
              <Reveal key={title} delay={index * 0.08}>
                <article className="glass card-hover h-full p-7">
                  <span className="text-sm font-black text-cyanGlow">0{index + 1}</span>
                  <h3 className="mt-10 text-2xl font-black">{title}</h3>
                  <p className="mt-4 leading-7 text-slate-400">{copy}</p>
                  <a href="/contact" className="mt-7 inline-flex items-center font-black text-cyanGlow">
                    Ask for this <ArrowRight className="ml-2" size={18} />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell glass p-8 md:p-14">
          <Reveal>
            <h2 className="heading-lg">Need a content system that your team can actually run?</h2>
            <p className="lead mt-5">Book a discovery call and we will map the right service mix for your month.</p>
            <div className="mt-8">
              <MagneticButton href="/contact" primary>
                Book a Discovery Call
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
