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

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden"; // lock scroll
    } else {
      document.body.style.overflow = "auto"; // unlock scroll
    }

    return () => {
      document.body.style.overflow = "auto"; // cleanup
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    
    return () => window.removeEventListener("resize", handleResize);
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
          <ThemeToggle />
        </div>

        {/* mobile nav */}

        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="z-50 cursor-pointer p-2 text-foreground md:hidden"
          aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
        >
          {isMenuOpen ? <LuX size={24} /> : <LuMenu size={24} />}
        </button>

        {isMenuOpen ? (
          <div
            className={cn(
              "fixed top-0 left-0 z-40 flex min-h-screen w-screen flex-col items-center justify-center overflow-y-hidden",
              "bg-background/95 backdrop-blur-md transition-all duration-300 ease-in",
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
              <div className="flex items-center justify-center">
                <ThemeToggle onMobile />
              </div>
            </div>
          </div>
        ) : (
          <div
            className={cn(
              "fixed top-0 left-[-150%] z-40 flex min-h-screen w-screen flex-col items-center justify-center overflow-y-hidden",
              "bg-background/95 backdrop-blur-md transition-all duration-300 ease-in",
            )}
          ></div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
