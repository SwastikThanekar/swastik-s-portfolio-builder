import { Github, MessageSquare, Database, Trophy, Satellite, Bot } from "lucide-react";

const projects = [
  {
    title: "Infrared Image Colorization & Enhancement",
    description:
      "AI pipeline for enhancing and colorizing Landsat 9 infrared and thermal satellite imagery using deep-learning architectures.",
    tech: ["Python", "Deep Learning", "Computer Vision", "Rasterio"],
    icon: Satellite,
    featured: true,
    visual: "from-cyan-300/25 via-teal-400/10 to-slate-950",
  },
  {
    title: "College RAG Chatbot",
    description:
      "Domain-specific retrieval chatbot grounded in college documents, with semantic search and context-aware response generation.",
    tech: ["Python", "RAG", "Embeddings", "FastAPI"],
    icon: Bot,
    featured: true,
    visual: "from-violet-300/20 via-indigo-400/10 to-slate-950",
  },
  {
    title: "T20 Cricket Match Predictor",
    description:
      "Machine learning system that predicts T20 match outcomes using data cleaning, EDA, feature engineering, and supervised models.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    icon: Trophy,
    featured: false,
    visual: "from-amber-300/20 via-orange-400/10 to-slate-950",
  },
  {
    title: "Muses – Museum Ticketing Chatbot",
    description:
      "Chatbot-based museum ticketing platform for visitor interactions, reservations, multilingual support, and crowd analytics.",
    tech: ["Python", "HTML", "CSS", "Database"],
    icon: MessageSquare,
    featured: false,
    visual: "from-rose-300/20 via-pink-400/10 to-slate-950",
  },
  {
    title: "EventEasePro – Event Platform",
    description:
      "College event discovery and management platform covering registration, attendance, feedback, certificates, and waitlists.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "SQLite"],
    icon: Database,
    featured: false,
    visual: "from-blue-300/20 via-sky-400/10 to-slate-950",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding bg-background">
      <div className="section-container">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="section-eyebrow">
              <span className="h-px w-7 bg-accent" />
              Selected work
          </span>
            <h2 className="mt-4 mb-3 font-display text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
              Ideas, meet implementation.
          </h2>
            <p className="max-w-xl leading-7 text-muted-foreground">
              A few projects where I’ve explored AI, data, and tools that make everyday experiences better.
          </p>
          </div>
          <a
            href="https://github.com/SwastikThanekar"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-accent"
          >
            More on GitHub
            <Github size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`glass-card overflow-hidden hover-lift group ${
                project.featured ? "md:col-span-1" : ""
              }`}
            >
              <div className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${project.visual}`}>
                <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_58%)]" />
                <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-slate-950/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 backdrop-blur">
                  {project.featured ? "Featured project" : "Project"}
                </span>
                <project.icon
                  aria-hidden="true"
                  className="relative text-white/80 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
                  size={68}
                  strokeWidth={1.1}
                />
                <span className="absolute bottom-4 right-5 font-display text-5xl font-semibold tracking-tighter text-white/15">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="p-6 md:p-7">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-accent md:text-2xl">
                      {project.title}
                    </h3>
                  </div>
                  <span className="mt-1 shrink-0 rounded-full bg-secondary p-2 text-muted-foreground">
                    <project.icon size={16} />
                  </span>
                </div>

                <p className="mb-5 mt-3 text-sm leading-6 text-muted-foreground">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 border-t border-border/70 pt-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-secondary/80 px-3 py-1.5 text-xs font-medium text-secondary-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
