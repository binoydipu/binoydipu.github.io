import Navbar from "../components/Navbar"
import { LuCircleAlert } from "react-icons/lu";
import StarBackground from "../components/StarBackground";

const NotFound = () => {
  const baseUrl = window.location.origin;

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Navbar />
      <StarBackground />

      <main className="mt-24 flex flex-col items-center gap-6 text-center">
        <LuCircleAlert className="h-16 w-16 text-primary" />
        <h1 className="text-5xl font-bold">404</h1>
        <p className="text-lg text-muted-foreground">
          Oops! The page you are looking for does not exist.
        </p>
        <a href={baseUrl} className="cosmic-button">
          Go Back Home
        </a>
      </main>
    </div>
  );
};

export default NotFound;
