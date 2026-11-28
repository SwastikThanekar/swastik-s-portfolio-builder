import { ArrowDown, ArrowUpRight, BrainCircuit, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { Button } from "./ui/button";

const focusAreas = ["Machine Learning", "Computer Vision", "Generative AI"];
const resumeUrl = `${import.meta.env.BASE_URL}Resume_Swastik_Thanekar.pdf`;

export const HeroSection = () => {
  return (
    <section
      id="top"
      className="hero-section relative isolate min-h-[760px] overflow-hidden pt-24 text-white md:min-h-[820px]"
    >
      <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-glow hero-glow-one absolute -z-10" />
      <div aria-hidden="true" className="hero-glow hero-glow-two absolute -z-10" />

      <div className="section-container grid min-h-[680px] items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-slate-200 shadow-lg shadow-black/10 backdrop-blur">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-300 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal-300" />
            </span>
            Electronics & Computer Science undergraduate
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-teal-300">
            Hello, I’m Swastik
          </p>
          <h1 className="font-display text-5xl font-semibold leading-[1.06] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
            I build things
            <br />
            <span className="hero-gradient-text">that think.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
            I’m an AI/ML developer exploring machine learning, computer vision,
            and generative AI—turning curious ideas into useful experiences.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button
              size="lg"
              className="group rounded-full bg-teal-300 px-6 text-slate-950 hover:bg-teal-200"
              asChild
            >
              <a href="#projects">
                Explore my work
                <ArrowUpRight className="ml-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={18} />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-white/20 bg-white/[0.04] px-6 text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
                View resume
              </a>
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <a
              href="https://github.com/SwastikThanekar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Swastik's GitHub profile"
              className="hero-social-link"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/swastik-thanekar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Swastik's LinkedIn profile"
              className="hero-social-link"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:swastikthanekar123@gmail.com"
              aria-label="Email Swastik"
              className="hero-social-link"
            >
              <Mail size={18} />
            </a>
            <span className="ml-2 text-sm text-slate-400">Let’s build something meaningful.</span>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-[500px] items-center justify-center py-4">
          <div className="hero-art relative aspect-square w-full max-w-[460px] overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-black/40">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-800/80 via-slate-950/90 to-[#071b25]" />
            <div aria-hidden="true" className="hero-art-grid absolute inset-0 opacity-50" />
            <div className="absolute left-7 top-7 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
              <Sparkles size={14} className="text-teal-300" />
              Areas I’m exploring
            </div>

            <div aria-hidden="true" className="hero-orbit hero-orbit-outer" />
            <div aria-hidden="true" className="hero-orbit hero-orbit-inner" />
            <div className="hero-core absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-teal-200/30 text-teal-200">
              <BrainCircuit size={58} strokeWidth={1.2} />
            </div>
            <div aria-hidden="true" className="hero-orbit-dot hero-orbit-dot-one" />
            <div aria-hidden="true" className="hero-orbit-dot hero-orbit-dot-two" />
            <div aria-hidden="true" className="hero-orbit-dot hero-orbit-dot-three" />

            {focusAreas.map((area, index) => (
              <div key={area} className={`hero-focus-chip hero-focus-chip-${index + 1}`}>
                <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
                {area}
              </div>
            ))}

            <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between border-t border-white/10 pt-5">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Curiosity → creation</p>
                <p className="mt-1 text-sm text-slate-200">Learning by building, one idea at a time.</p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.06] p-2 text-teal-200">
                <ArrowDown size={16} />
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};
