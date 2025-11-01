import Navbar from "../components/Navbar"
import ThemeToggle from "../components/ThemeToggle"
import { LuCircleAlert } from "react-icons/lu";

const NotFound = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Navbar />
      <ThemeToggle />

      <div className="mt-24 flex flex-col items-center gap-6 text-center">
        <LuCircleAlert className="h-16 w-16 text-primary" />
        <h1 className="text-5xl font-bold">404</h1>
        <p className="text-lg text-muted-foreground">
          Oops! The page you are looking for does not exist.
        </p>
        <a href="https://binoydipu.github.io/" className="cosmic-button">
          Go Back Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
