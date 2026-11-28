const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Python", "Java", "C", "C++", "SQL", "JavaScript"],
  },
  {
    title: "Machine Learning",
    skills: ["Scikit-learn", "Feature Engineering", "Model Evaluation", "Pandas", "NumPy"],
  },
  {
    title: "AI & Generative AI",
    skills: ["RAG", "Embeddings", "Semantic Search", "Prompt Engineering", "Google Gemini"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "SQLite"],
  },
  {
    title: "Development Tools",
    skills: ["Git", "GitHub", "VS Code", "FastAPI", "Node.js", "Google Cloud"],
  },
  {
    title: "Computer Vision",
    skills: ["Deep Learning", "Rasterio", "Image Processing", "Model Evaluation"],
  },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding bg-muted/30">
      <div className="section-container">
        <div className="mb-12 max-w-2xl">
          <span className="section-eyebrow">
            <span className="h-px w-7 bg-accent" />
            The toolkit
          </span>
          <h2 className="mt-4 mb-4 font-display text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
            Tools for turning ideas into reality
          </h2>
          <p className="max-w-xl leading-7 text-muted-foreground">
            A growing toolkit across machine learning, generative AI, computer vision, and software development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="glass-card p-6 hover-lift group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent transition-transform group-hover:scale-125" />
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
