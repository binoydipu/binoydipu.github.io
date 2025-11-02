import { useEffect, useState } from "react";
import { cn } from "../lib/utils";
import { LuMoon, LuSun } from "react-icons/lu";

const ThemeToggle = ({ className = "", onMobile = false }) => {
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

  const buttonCLasses = cn(
    "h-10 w-10 rounded-full p-2 transition-colors duration-300 hover:bg-primary/20 focus:outline-hidden",
    className,
    onMobile ? "" : "fixed top-4 right-4 z-50",
  );

  return isDarkMode ? (
    <LuSun
      onClick={toggleTheme}
      className={`${buttonCLasses} text-yellow-300`}
    />
  ) : (
    <LuMoon
      onClick={toggleTheme}
      className={`${buttonCLasses} text-blue-900`}
    />
  );
};

export default ThemeToggle;
