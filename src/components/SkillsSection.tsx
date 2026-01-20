const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["C", "C++", "Python", "Java", "SQL"],
  },
  {
    title: "Web Development",
    skills: ["HTML", "CSS", "React", "TypeScript"],
  },
  {
    title: "Tools & IDEs",
    skills: ["VS Code", "Keil", "Proteus", "Git"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MySQL"],
  },
  {
    title: "Core Concepts",
    skills: ["OOP", "DBMS", "Data Structures", "Algorithms"],
  },
  {
    title: "Systems & Networks",
    skills: ["Computer Networks", "Microcontrollers", "8051", "Embedded Systems"],
  },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding bg-muted/30">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Technical Skills
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Technologies I Work With
          </h2>
          <p className="text-muted-foreground">
            A diverse skill set spanning programming, web development, systems, and databases
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="glass-card p-6 hover-lift"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
