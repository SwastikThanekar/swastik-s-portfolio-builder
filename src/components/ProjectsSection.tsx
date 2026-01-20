import { ExternalLink, Github, MessageSquare, Package, Vote, Layout, Cpu } from "lucide-react";
import { Button } from "./ui/button";

const projects = [
  {
    title: "Chatbot Museum Ticket Booking",
    description:
      "An intelligent chatbot system for museum ticket booking with natural language processing capabilities for seamless user interaction.",
    tech: ["Python", "NLP", "Flask", "SQLite"],
    icon: MessageSquare,
    featured: true,
  },
  {
    title: "Java Inventory Management System",
    description:
      "A comprehensive inventory management solution with real-time stock tracking, reporting, and user management features.",
    tech: ["Java", "JDBC", "MySQL", "Swing"],
    icon: Package,
    featured: true,
  },
  {
    title: "Online Voting System",
    description:
      "A secure web-based voting platform with user authentication, vote casting, and real-time result tabulation.",
    tech: ["Java", "PostgreSQL", "HTML", "CSS"],
    icon: Vote,
    featured: false,
  },
  {
    title: "JavaFX Exam Seating System",
    description:
      "An automated exam seating arrangement system with conflict detection and optimized seat allocation algorithms.",
    tech: ["JavaFX", "Java", "PostgreSQL"],
    icon: Layout,
    featured: false,
  },
  {
    title: "8051 Microcontroller Projects",
    description:
      "Hardware projects including keypad calculator and LCD interfacing using 8051 microcontroller with embedded C programming.",
    tech: ["8051", "Embedded C", "Keil", "Proteus"],
    icon: Cpu,
    featured: false,
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding bg-background">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Featured Projects
          </h2>
          <p className="text-muted-foreground">
            A collection of projects showcasing my skills in software development,
            databases, and embedded systems
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`glass-card overflow-hidden hover-lift group ${
                project.featured ? "md:col-span-1" : ""
              }`}
            >
              {/* Project Header */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <project.icon className="text-accent" size={24} />
                  </div>
                  <div className="flex gap-2">
                    <a
                      href="#"
                      className="p-2 rounded-lg bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                    >
                      <Github size={18} />
                    </a>
                    <a
                      href="#"
                      className="p-2 rounded-lg bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-medium rounded bg-secondary text-secondary-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="outline" size="lg" asChild>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2" size={18} />
              View All on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
