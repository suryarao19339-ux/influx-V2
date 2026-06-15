import { CheckCircle2 } from "lucide-react";
import { MagneticButton, Reveal } from "../components/Motion";
import { caseStudies } from "../data/site";

export default function CaseStudies() {
  return (
    <main>
      <section className="container-shell py-20 md:py-28">
        <Reveal>
          <span className="eyebrow">Case Studies</span>
          <h1 className="heading-xl max-w-5xl">Better content systems create better customer confidence.</h1>
          <p className="lead mt-6">
            Transformation stories for small businesses that needed clarity, consistency, and production momentum.
          </p>
        </Reveal>
      </section>

      <section className="section pt-0">
        <div className="container-shell grid gap-5">
          {caseStudies.map((study, index) => (
            <Reveal key={study.client} delay={index * 0.08}>
              <article className="glass grid gap-6 p-6 md:grid-cols-[.7fr_1.3fr] md:p-8">
                <div>
                  <span className="text-sm font-black text-cyanGlow">{study.client}</span>
                  <div className="my-5 font-display text-6xl font-black">{study.metric}</div>
                  <p className="text-slate-300">{study.label}</p>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <h2 className="text-xl font-black">Challenge</h2>
                    <p className="mt-3 leading-7 text-slate-400">{study.challenge}</p>
                  </div>
                  <div>
                    <h2 className="text-xl font-black">Solution</h2>
                    <p className="mt-3 leading-7 text-slate-400">{study.solution}</p>
                  </div>
                  <div className="md:col-span-2">
                    <h2 className="text-xl font-black">Results</h2>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                      {study.results.map((result) => (
                        <li key={result} className="flex items-center gap-2 text-slate-200">
                          <CheckCircle2 className="text-cyanGlow" size={18} /> {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-shell glass p-8 md:p-14">
          <Reveal>
            <h2 className="heading-lg">Want a before-and-after like this for your business?</h2>
            <p className="lead mt-5">Start with a discovery call and a practical content audit.</p>
            <div className="mt-8">
              <MagneticButton href="/contact" primary>
                Start a Case Study
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
