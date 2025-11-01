import { useEffect, useState } from "react";
import { cn } from "../lib/utils";
import { LuMoon, LuSun } from "react-icons/lu";

const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDarkMode(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDarkMode(false);
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "fixed top-4 right-4 z-50 rounded-full p-2 max-sm:hidden",
        "cursor-pointer transition-colors duration-300 hover:bg-primary/20 focus:outline-hidden",
      )}
    >
      {isDarkMode ? (
        <LuSun className="h-6 w-6 text-yellow-300" />
      ) : (
        <LuMoon className="h-6 w-6 text-blue-900" />
      )}
    </button>
  );
};

export default ThemeToggle;
