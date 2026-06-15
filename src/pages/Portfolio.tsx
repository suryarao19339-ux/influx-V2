import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, PlayCircle, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Reveal } from "../components/Motion";
import SectionHeader from "../components/SectionHeader";
import { portfolioItems } from "../data/site";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<(typeof portfolioItems)[number] | null>(null);
  const filters = ["All", ...Array.from(new Set(portfolioItems.map((item) => item.type)))];
  const visible = useMemo(
    () => (filter === "All" ? portfolioItems : portfolioItems.filter((item) => item.type === filter)),
    [filter],
  );

  return (
    <main>
      <section className="container-shell py-20 md:py-28">
        <Reveal>
          <span className="eyebrow">Portfolio</span>
          <h1 className="heading-xl max-w-5xl">Reels, posts, videos, and campaigns with a premium finish.</h1>
          <p className="lead mt-6">
            Filter the gallery by content type and open each item for creative context. Live Instagram embeds can be
            added once the account API or widget is connected.
          </p>
        </Reveal>
      </section>

      <section className="section pt-0">
        <div className="container-shell">
          <Reveal>
            <div className="mb-8 flex flex-wrap gap-2">
              {filters.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`rounded-lg border px-4 py-2 text-sm font-black transition ${
                    filter === item
                      ? "border-cyanGlow/60 bg-electric text-white"
                      : "border-white/15 bg-white/[0.06] text-slate-300 hover:border-cyanGlow/50"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </Reveal>
          <motion.div layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((item) => (
                <motion.article
                  layout
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="group relative min-h-[390px] overflow-hidden rounded-lg border border-white/15"
                  onClick={() => setActive(item)}
                >
                  <img src={item.image} alt={item.title} className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                  <button className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white text-ink transition group-hover:scale-110">
                    <PlayCircle size={22} />
                  </button>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="mb-3 inline-flex rounded-full bg-electric/20 px-3 py-1 text-xs font-black text-cyan-100">
                      {item.category}
                    </span>
                    <h2 className="text-2xl font-black">{item.title}</h2>
                    <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Video Showcase"
            title="Built for motion-first brand storytelling."
            copy="Use this area for embedded reels, campaign films, YouTube/Vimeo cuts, or native MP4 previews."
          />
          <Reveal>
            <div className="glass grid min-h-[430px] place-items-center overflow-hidden bg-[linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.74)),url('https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1500&q=85')] bg-cover bg-center p-8 text-center">
              <div>
                <PlayCircle className="mx-auto mb-5 text-cyanGlow" size={58} />
                <h2 className="font-display text-4xl font-black">Featured reel / video embed</h2>
                <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-300">
                  Connect real portfolio videos here for a high-converting production showcase.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Instagram Feed"
            title="Designed to connect with the live Influx Studio feed."
            action={
              <a className="button" href="https://www.instagram.com/influxstudio.in/">
                Open Instagram <ExternalLink className="ml-2" size={16} />
              </a>
            }
          />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {portfolioItems.slice(0, 4).map((item) => (
              <Reveal key={item.title}>
                <a href="https://www.instagram.com/influxstudio.in/" className="block aspect-square overflow-hidden rounded-lg border border-white/15">
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover transition hover:scale-105" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {active && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-xl" onClick={() => setActive(null)}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass max-w-3xl overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={active.image} alt={active.title} className="h-72 w-full object-cover" />
            <div className="p-6">
              <button className="float-right rounded-lg border border-white/15 p-2" onClick={() => setActive(null)}>
                <X size={18} />
              </button>
              <span className="text-sm font-black text-cyanGlow">{active.category}</span>
              <h2 className="mt-2 text-3xl font-black">{active.title}</h2>
              <p className="mt-4 leading-7 text-slate-300">{active.description}</p>
            </div>
          </motion.div>
        </div>
      )}
    </main>
  );
}
