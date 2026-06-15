import type { ReactNode } from "react";
import { Reveal } from "./Motion";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  copy?: string;
  action?: ReactNode;
};

export default function SectionHeader({ eyebrow, title, copy, action }: SectionHeaderProps) {
  return (
    <Reveal>
      <div className="mb-9 grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="heading-lg max-w-4xl">{title}</h2>
        </div>
        {copy && <p className="max-w-xl leading-7 text-slate-400">{copy}</p>}
        {action}
      </div>
    </Reveal>
  );
}
