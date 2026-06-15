import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { FormEvent, useState } from "react";
import { Reveal } from "../components/Motion";

export default function Contact() {
  const [status, setStatus] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Thanks. Influx Studio will reply with next steps shortly.");
    event.currentTarget.reset();
  }

  return (
    <main>
      <section className="container-shell py-20 md:py-28">
        <Reveal>
          <span className="eyebrow">Contact</span>
          <h1 className="heading-xl max-w-5xl">Book a discovery call for your content engine.</h1>
          <p className="lead mt-6">
            Tell us what you are building, where your online presence feels stuck, and what kind of content support
            would make the next month easier.
          </p>
        </Reveal>
      </section>

      <section className="section pt-0">
        <div className="container-shell grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
          <Reveal>
            <aside className="glass h-full p-7">
              <h2 className="font-display text-3xl font-black">Start here.</h2>
              <div className="mt-8 grid gap-5 text-slate-300">
                <p className="flex gap-3">
                  <MapPin className="shrink-0 text-cyanGlow" /> 90/22A Second Floor, Malviya Nagar, New Delhi, Delhi,
                  India
                </p>
                <a className="flex gap-3" href="mailto:hello.influxstudios@gmail.com">
                  <Mail className="shrink-0 text-cyanGlow" /> hello.influxstudios@gmail.com
                </a>
                <a className="flex gap-3" href="tel:+918851155845">
                  <Phone className="shrink-0 text-cyanGlow" /> +91 88511 55845
                </a>
                <a className="flex gap-3" href="https://www.instagram.com/influxstudio.in/">
                  <Instagram className="shrink-0 text-cyanGlow" /> @influxstudio.in
                </a>
              </div>
            </aside>
          </Reveal>

          <Reveal>
            <form className="glass p-7" onSubmit={submit}>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-sm font-black text-slate-200">
                  Name
                  <input className="rounded-lg border border-white/15 bg-white/[0.06] px-4 py-3 text-white outline-none focus:border-cyanGlow" required />
                </label>
                <label className="grid gap-2 text-sm font-black text-slate-200">
                  Business name
                  <input className="rounded-lg border border-white/15 bg-white/[0.06] px-4 py-3 text-white outline-none focus:border-cyanGlow" required />
                </label>
                <label className="grid gap-2 text-sm font-black text-slate-200">
                  Service
                  <select className="rounded-lg border border-white/15 bg-night px-4 py-3 text-white outline-none focus:border-cyanGlow">
                    <option>Monthly social media content</option>
                    <option>Reels production</option>
                    <option>Video production</option>
                    <option>Event coverage</option>
                    <option>Personal branding</option>
                    <option>Not sure yet</option>
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-black text-slate-200">
                  Budget
                  <select className="rounded-lg border border-white/15 bg-night px-4 py-3 text-white outline-none focus:border-cyanGlow">
                    <option>Need guidance</option>
                    <option>Starter setup</option>
                    <option>Monthly retainer</option>
                    <option>Campaign budget</option>
                  </select>
                </label>
              </div>
              <label className="mt-4 grid gap-2 text-sm font-black text-slate-200">
                Project details
                <textarea
                  className="min-h-36 rounded-lg border border-white/15 bg-white/[0.06] px-4 py-3 text-white outline-none focus:border-cyanGlow"
                  placeholder="Tell us about your business, goals, timeline, and current Instagram profile."
                />
              </label>
              <button type="submit" className="button button-primary mt-5">
                Send Inquiry
              </button>
              {status && <p className="mt-4 text-sm font-bold text-cyanGlow">{status}</p>}
            </form>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-shell grid gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="glass h-full p-7">
              <span className="eyebrow">Calendly Integration</span>
              <h2 className="font-display text-4xl font-black">Ready for live scheduling.</h2>
              <p className="mt-5 leading-7 text-slate-400">
                Replace this placeholder with your Calendly event link when the account is ready.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="glass grid min-h-[360px] place-items-center border-dashed p-7 text-center">
              <div>
                <h3 className="text-2xl font-black">Calendly booking module</h3>
                <p className="mt-3 text-slate-400">Embed your discovery call calendar here.</p>
                <a className="button button-primary mt-6" href="mailto:hello.influxstudios@gmail.com">
                  Request Available Slots
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
