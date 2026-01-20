import { Code, Cpu, Users, Lightbulb } from "lucide-react";

const highlights = [
  {
    icon: Code,
    title: "Software Development",
    description: "Building applications with Java, Python, and web technologies",
  },
  {
    icon: Cpu,
    title: "Systems & AI",
    description: "Exploring microcontrollers, computer networks, and AI concepts",
  },
  {
    icon: Users,
    title: "IEEE Activities",
    description: "Organizing tech events, workshops, and hackathons",
  },
  {
    icon: Lightbulb,
    title: "Problem Solver",
    description: "Passionate about building real-world solutions",
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div>
            <span className="text-accent font-medium text-sm uppercase tracking-wider">
              About Me
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
              A passionate tech enthusiast with a drive to innovate
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a Computer Engineering student with a deep interest in software development, 
                artificial intelligence, and systems programming. My journey in tech has been 
                shaped by hands-on experience with various projects and active participation 
                in the technical community.
              </p>
              <p>
                As an IEEE member, I've had the opportunity to organize tech events, workshops, 
                and hackathons, which has honed my leadership and communication skills. I believe 
                in the power of collaboration and continuous learning.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new technologies, participating 
                in hackathons, or contributing to technical communities. I'm always eager to 
                take on new challenges and grow as a developer.
              </p>
            </div>
          </div>

          {/* Highlight Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="glass-card p-6 hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <item.icon className="text-accent" size={24} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
