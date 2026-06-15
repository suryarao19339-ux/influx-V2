import { Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { navItems } from "../data/site";
import CustomCursor from "./CustomCursor";
import { ParallaxGlow } from "./Motion";

export default function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <CustomCursor />
      <ParallaxGlow />
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/75 backdrop-blur-2xl">
        <div className="container-shell flex min-h-[76px] items-center justify-between gap-4">
          <NavLink to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="grid h-10 w-10 place-items-center rounded-lg border border-cyanGlow/45 bg-electric/20 font-display font-black shadow-softGlow">
              IX
            </span>
            <span className="font-extrabold leading-tight">
              Influx Studio
              <small className="block text-xs font-bold text-slate-400">Culture in Motion</small>
            </span>
          </NavLink>

          <nav
            className={`${open ? "grid" : "hidden"} absolute left-3 right-3 top-20 rounded-lg border border-white/15 bg-ink/95 p-3 backdrop-blur-2xl md:static md:flex md:border-0 md:bg-transparent md:p-0`}
          >
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-bold transition ${
                    isActive ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <NavLink to="/contact" className="button button-primary hidden md:inline-flex">
              Book a Call
            </NavLink>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-lg border border-white/15 bg-white/[0.07] md:hidden"
              aria-label="Toggle menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <Outlet />

      <footer className="border-t border-white/10 py-10 text-slate-400">
        <div className="container-shell grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <strong className="text-white">Influx Studio</strong>
            <br />
            Malviya Nagar, New Delhi. hello.influxstudios@gmail.com
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-bold">
            <a href="https://www.instagram.com/influxstudio.in/">Instagram</a>
            <a href="tel:+918851155845">+91 88511 55845</a>
            <a href="tel:+919599623471">+91 95996 23471</a>
          </div>
        </div>
      </footer>
    </>
  );
}
