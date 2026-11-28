import { Code, Cpu, Users, Lightbulb } from "lucide-react";

const highlights = [
  {
    icon: Code,
    title: "Machine Learning",
    description: "Building predictive models with Python, Scikit-learn, and data preprocessing",
  },
  {
    icon: Cpu,
    title: "AI & Computer Vision",
    description: "Working with deep learning, satellite imagery, image enhancement, and colorization",
  },
  {
    icon: Users,
    title: "IEEE Activities",
    description: "Serving as Vice Chairperson and coordinating technical events and workshops",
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
            <span className="section-eyebrow">
              <span className="h-px w-7 bg-accent" />
              A little about me
            </span>
            <h2 className="mt-4 mb-6 font-display text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl">
              Curious by nature.
              <br />
              <span className="text-accent">Builder by practice.</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm an Electronics and Computer Science undergraduate with hands-on experience
                in Machine Learning, Computer Vision, Generative AI, and Retrieval-Augmented
                Generation. I enjoy turning data and AI concepts into practical applications.
              </p>
              <p>
                As Vice Chairperson of the IEEE PCE Student Branch, I coordinate technical
                events, workshops, and student initiatives. I am also Secretary of the
                Rotaract Club of Thane East.
              </p>
              <p>
                My current work includes satellite image enhancement and colorization,
                domain-specific RAG chatbots, and machine learning applications.
              </p>
            </div>
          </div>

          {/* Highlight Cards */}
          <div className="relative grid gap-4 sm:grid-cols-2">
            <div aria-hidden="true" className="absolute -inset-5 -z-10 rounded-[2rem] bg-gradient-to-br from-teal-100/70 via-transparent to-cyan-100/70 blur-2xl" />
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
