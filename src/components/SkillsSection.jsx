import { useState } from "react";
import { cn } from "../lib/utils";

const skills = [
  // --- Frontend ---
  { name: "HTML/CSS", level: 95, category: "frontend" },
  { name: "JavaScript (ES6+)", level: 80, category: "frontend" },
  { name: "React.js", level: 85, category: "frontend" },
  { name: "Tailwind CSS", level: 88, category: "frontend" },
  { name: "Bootstrap", level: 65, category: "frontend" },

  // --- Backend ---
  { name: "PHP", level: 70, category: "backend" },
  { name: "FastAPI", level: 82, category: "backend" },

  // --- Database & Tools ---
  { name: "MySQL", level: 75, category: "database" },
  { name: "PostgreSQL", level: 78, category: "database" },
  { name: "Firebase", level: 70, category: "database" },

  // --- Machine Learning & Data Science ---
  { name: "Python", level: 90, category: "ML" },
  { name: "scikit-learn", level: 80, category: "ML" },
  { name: "Pandas", level: 85, category: "ML" },
  { name: "NumPy", level: 85, category: "ML" },
  { name: "Matplotlib", level: 75, category: "ML" },
  { name: "PyTorch", level: 70, category: "ML" },
  { name: "TensorFlow", level: 75, category: "ML" },

  // --- Tools & Others ---
  { name: "Git & GitHub", level: 88, category: "tools" },
  { name: "VS Code", level: 95, category: "tools" },
  { name: "Docker", level: 60, category: "tools" },
  { name: "Figma", level: 65, category: "tools" },
  { name: "Linux/CLI", level: 75, category: "tools" },
];

const categories = ["all", "frontend", "backend", "database", "ML", "tools"];

const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("frontend");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory,
  );

  return (
    <section id="skills" className="relative px-2 py-24 sm:px-4">
      <div className="container mx-auto max-w-5xl">
        <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
          My <span className="text-primary"> Skills</span>
        </h2>

        <div className="mb-12 flex flex-wrap justify-center gap-4">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "rounded-full px-5 py-2 capitalize transition-colors duration-300",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary",
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="z-10 card-hover rounded-lg bg-card p-6 shadow-xs"
            >
              <div className="mb-4 text-left">
                <h3 className="text-lg font-semibold">{skill.name}</h3>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary/50">
                <div
                  className="h-2 origin-left animate-[grow_1.5s_ease-out] rounded-full bg-primary"
                  style={{ width: skill.level + "%" }}
                />
              </div>

              <div className="mt-1 text-right">
                <span className="text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
