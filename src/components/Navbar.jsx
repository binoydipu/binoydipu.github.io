import { useEffect, useState } from "react";
import { cn } from "../lib/utils";
import { LuMenu, LuX } from "react-icons/lu";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <nav
      className={cn(
        "fixed z-40 w-full transition-all duration-300",
        isScrolled
          ? "bg-background/80 py-3 shadow-xs backdrop-blur-md"
          : "py-5",
      )}
    >
      <div className="container flex items-center justify-between">
        <a
          href="#hero"
          className="flex items-center text-xl font-bold text-primary"
        >
          <span className="relative z-10">
            <span className="text-glow text-foreground">Binoy Barman</span>{" "}
            Portfolio
          </span>
        </a>

        {/* desktop nav */}
        <div className="hidden space-x-8 md:flex">
          {navItems.map((item, key) => (
            <a href={item.href} key={key} className="nav-link">
              {item.name}
            </a>
          ))}
        </div>

        {/* mobile nav */}

        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="z-50 p-2 text-foreground md:hidden"
          aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
        >
          {isMenuOpen ? (
            <LuX className="h-10 w-10 rounded-full p-2 hover:bg-primary/20" />
          ) : (
            <LuMenu size={24} />
          )}
        </button>

        <div
          className={cn(
            "fixed inset-0 z-40 flex flex-col items-center justify-center bg-background/95 backdrop-blur-md",
            "transition-all duration-300 md:hidden",
            isMenuOpen
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0",
          )}
        >
          <div className="flex flex-col space-y-8">
            {navItems.map((item, key) => (
              <a
                href={item.href}
                key={key}
                className="nav-link"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}

            <ThemeToggle mobileOnly position="bottom-right" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
