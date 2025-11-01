import { useEffect, useState } from "react";
import { cn } from "../lib/utils";
import { LuMoon, LuSun } from "react-icons/lu";

const ThemeToggle = ({
  className = "",
  position = "top-right",
  mobileOnly = false,
}) => {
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

  // Define position presets
  const positionClasses = {
    "top-right": "top-4 right-4",
    "bottom-left": "bottom-4 left-4",
    "bottom-right": "bottom-5 right-5",
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "fixed z-50 rounded-full p-2 transition-colors duration-300 hover:bg-primary/20 focus:outline-hidden",
        positionClasses[position],
        mobileOnly ? "md:hidden" : "max-md:hidden",
        className,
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
