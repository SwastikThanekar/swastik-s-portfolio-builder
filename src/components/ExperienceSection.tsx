import { Users, Trophy, Calendar, Award } from "lucide-react";

const experiences = [
  {
    title: "Vice Chairperson",
    organization: "IEEE PCE Student Branch",
    period: "2025 - 2026",
    description:
      "Coordinate technical events, workshops, competitions, and student-focused technology initiatives.",
    highlights: ["Technical Events", "Workshops", "Competitions"],
    icon: Users,
  },
  {
    title: "Secretary",
    organization: "Rotaract Club of Thane East",
    period: "2026 - 2027",
    description:
      "Manage organizational activities, project coordination, communication, and event execution.",
    highlights: ["Project Coordination", "Communication", "Event Execution"],
    icon: Trophy,
  },
  {
    title: "B Tech Student",
    organization: "Pillai College of Engineering",
    period: "Expected 2027",
    description:
      "Pursuing Electronics and Computer Science with coursework in AI, ML, data structures, databases, and networks.",
    highlights: ["Machine Learning", "AI", "Data Structures"],
    icon: Calendar,
  },
];

const achievements = [
  "Vice Chairperson of the IEEE PCE Student Branch",
  "Secretary of the Rotaract Club of Thane East",
  "Built AI projects across computer vision and RAG",
  "Organized workshops on AI, Cloud Computing, Cyber Security, and Electronics",
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding bg-muted/30">
      <div className="section-container">
        <div className="mb-12 max-w-2xl">
          <span className="section-eyebrow">
            <span className="h-px w-7 bg-accent" />
            Beyond the code
          </span>
          <h2 className="mt-4 mb-4 font-display text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
            Leadership is part of the work.
          </h2>
          <p className="max-w-xl leading-7 text-muted-foreground">
            I care about building strong technical communities as much as building strong software.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {experiences.map((exp, index) => (
            <div
              key={exp.title}
              className="glass-card p-6 hover-lift group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6 flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <exp.icon className="text-accent transition-colors group-hover:text-accent-foreground" size={23} />
                </div>
                <div className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                  {exp.period}
                </div>
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-1">
                {exp.title}
              </h3>
              <div className="text-sm text-muted-foreground mb-3">
                {exp.organization}
              </div>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {exp.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="px-2 py-1 text-xs rounded bg-secondary text-secondary-foreground"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div className="glass-card relative overflow-hidden p-7 md:p-9">
          <div aria-hidden="true" className="absolute -right-10 -top-20 h-56 w-56 rounded-full bg-teal-100/70 blur-3xl" />
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
              <Award className="text-accent" size={20} />
            </div>
            <h3 className="font-display text-xl font-semibold text-foreground">
              Key Achievements
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50"
              >
                <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                <span className="text-sm text-foreground">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
