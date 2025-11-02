import { LuArrowDown } from "react-icons/lu";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center px-2 sm:px-4"
    >
      <div className="z-10 container mx-auto max-w-4xl text-center">
        <div className="space-y-6">
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            <span className="animate-fade-in opacity-0">Hi, I'm</span>
            <span className="ml-2 animate-fade-in-delay-1 text-primary opacity-0">
              Binoy
            </span>
            <span className="text-gradient ml-2 animate-fade-in-delay-2 opacity-0">
              Barman
            </span>
          </h1>

          <p className="max-2-2xl mx-auto animate-fade-in-delay-3 text-lg text-muted-foreground opacity-0 md:text-xl">
            I'm a final-year Computer Science student who loves exploring the
            universe of code — crafting mobile/web apps, experimenting with
            machine learning, and turning complex ideas into simple,
            human-centered solutions. Always reaching for new frontiers, one
            line of code at a time.
          </p>

          <div className="flex animate-fade-in-delay-4 justify-center pt-4 opacity-0">
            <a href="#projects" className="cosmic-button">
              View My Work
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 transform animate-bounce flex-col items-center">
        <span className="mb-2 text-sm text-muted-foreground">Scroll</span>
        <LuArrowDown className="h-5 w-5 text-primary" />
      </div>
    </section>
  );
};

export default HeroSection;
