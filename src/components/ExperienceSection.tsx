import { Users, Trophy, Calendar, Award } from "lucide-react";

const experiences = [
  {
    title: "IEEE Member & Event Organizer",
    organization: "IEEE Student Branch",
    period: "2023 - Present",
    description:
      "Actively involved in organizing technical events, workshops, and fostering a community of tech enthusiasts.",
    highlights: ["Tech Workshops", "Event Management", "Community Building"],
    icon: Users,
  },
  {
    title: "Hackathon Participant",
    organization: "Multiple Events",
    period: "2023 - Present",
    description:
      "Participated in various hackathons including Debugging Marathon and Tech Arena, developing innovative solutions under time constraints.",
    highlights: ["Debugging Marathon", "Tech Arena", "Problem Solving"],
    icon: Trophy,
  },
  {
    title: "Workshop Facilitator",
    organization: "Technical Events",
    period: "2023 - Present",
    description:
      "Conducted workshops on programming fundamentals and introduced peers to new technologies and development practices.",
    highlights: ["Programming Basics", "Technical Sessions", "Peer Learning"],
    icon: Calendar,
  },
];

const achievements = [
  "Participated in multiple hackathons",
  "Organized tech events for 100+ participants",
  "Completed certifications in programming",
  "Active contributor to IEEE activities",
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding bg-muted/30">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Experience
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Activities & Achievements
          </h2>
          <p className="text-muted-foreground">
            Leadership roles, hackathon participation, and community contributions
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {experiences.map((exp, index) => (
            <div
              key={exp.title}
              className="glass-card p-6 hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <exp.icon className="text-accent" size={24} />
              </div>
              <div className="text-sm text-accent font-medium mb-1">
                {exp.period}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1">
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
        <div className="glass-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <Award className="text-accent" size={20} />
            </div>
            <h3 className="text-xl font-semibold text-foreground">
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
