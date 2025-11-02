import { LuExternalLink, LuGithub, LuArrowRight } from "react-icons/lu";
import Tooltip from "./Tooltip";

const projects = [
  {
    id: 1,
    title: "Guardi-X Security App",
    description: "Social security app made with Flutter & Firebase.",
    image: "/projects/project1.png",
    tags: ["Flutter", "Firebase", "Security"],
    demoUrl: "#",
    githubUrl: "https://github.com/binoydipu/guardi-x",
  },
  {
    id: 2,
    title: "AJLS Web App",
    description: "Automatic Juditial Law Suggestion System.",
    image: "/projects/project2.png",
    tags: ["ML", "React", "FastAPI", "PostgreSQL"],
    demoUrl: "#",
    githubUrl: "https://github.com/binoydipu/ajls-frontend",
  },
  {
    id: 3,
    title: "KobiGPT",
    description: "Rabindranath Tagore Poem Generator AI.",
    image: "/projects/project3.png",
    tags: ["Transformer", "GPT", "Bengali-poem"],
    demoUrl: "#",
    githubUrl: "https://github.com/binoydipu/kobigpt",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="relative px-2 py-24 sm:px-4">
      <div className="container mx-auto max-w-5xl">
        <h2 className="mb-4 text-center text-3xl font-bold md:text-4xl">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
          Here are some of my recent projects. Each project was crafted with
          attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group card-hover overflow-hidden rounded-lg bg-card shadow-xs"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.tags.map((tag, key) => (
                    <span
                      key={key}
                      className="text-secondary-foreground rounded-full border bg-secondary px-2 py-1 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="mb-1 text-xl font-semibold">{project.title}</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  {project.description}
                </p>
                <div className="flex items-center">
                  <div className="flex w-full justify-center space-x-3">
                    <Tooltip text="View Demo">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        className="text-foreground/80 transition-colors duration-300 hover:text-primary"
                      >
                        <LuExternalLink size={20} />
                      </a>
                    </Tooltip>
                    <Tooltip text="Github Repo">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        className="text-foreground/80 transition-colors duration-300 hover:text-primary"
                      >
                        <LuGithub size={20} />
                      </a>
                    </Tooltip>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://github.com/binoydipu"
            target="_blank"
            className="mx-auto flex w-fit cosmic-button items-center gap-2"
          >
            Check My Github <LuArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
