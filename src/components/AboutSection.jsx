import { LuBrain, LuCodeXml, LuLayers } from "react-icons/lu";

const cv_download_url =
  "https://drive.google.com/uc?export=download&id=1FBotxLSdy8JhCD7Kha_crVykiF5qwdPn";

const AboutSection = () => {
  return (
    <section id="about" className="relative px-2 py-24 sm:px-4">
      <div className="container mx-auto max-w-5xl">
        <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Final-Year Computer Science Student & Passionate Developer
            </h3>

            <p className="text-muted-foreground">
              I'm a final-year Computer Science student passionate about
              building meaningful digital experiences. My focus is on creating
              intuitive web applications and exploring how intelligent systems
              can solve real-world problems.
            </p>

            <p className="text-muted-foreground">
              Combining creativity with technical precision, I enjoy designing
              clean interfaces, optimizing backend logic, and applying machine
              learning to extract actionable insights from data.
            </p>

            <div className="flex flex-col justify-center gap-4 pt-4 sm:flex-row">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>

              <a
                href={cv_download_url}
                target="_blank"
                rel="noopener noreferrer"
                className="cosmic-ghost-button"
              >
                Download CV
              </a>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border card-hover p-6">
              <div className="flex flex-col items-center gap-3 sm:gap-4 md:flex-row md:items-start">
                <div className="rounded-full bg-primary/10 p-3">
                  <LuCodeXml className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="text-center text-lg font-semibold md:text-left">
                    Full-Stack Development
                  </h4>
                  <p className="text-center text-muted-foreground md:text-left">
                    Crafting responsive, accessible, and performance-optimized
                    web applications using modern frameworks like React,
                    Tailwind CSS, and PHP/Bootstrap.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border card-hover p-6">
              <div className="flex flex-col items-center gap-4 md:flex-row md:items-start">
                <div className="rounded-full bg-primary/10 p-3">
                  <LuBrain className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="text-center text-lg font-semibold md:text-left">
                    AI & Machine Learning Research
                  </h4>
                  <p className="text-center text-muted-foreground md:text-left">
                    Exploring AI and ML applications, focusing on real-world
                    solutions such as legal automation and urban traffic
                    prediction.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border card-hover p-6">
              <div className="flex flex-col items-center gap-4 md:flex-row md:items-start">
                <div className="rounded-full bg-primary/10 p-3">
                  <LuLayers className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="text-center text-lg font-semibold md:text-left">
                    Competitive Programming
                  </h4>
                  <p className="text-center text-muted-foreground md:text-left">
                    Strengthening problem-solving and coding efficiency through
                    regular practice on platforms like Codeforces and Codechef.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
