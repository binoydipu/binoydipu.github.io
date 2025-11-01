import { LuArrowUp } from "react-icons/lu";
import Tooltip from "../components/Tooltip";

const Footer = () => {
  return (
    <footer className="relative mt-12 flex flex-wrap items-center justify-between border-t border-border bg-card px-4 py-12 pt-8">
      <p className="text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Binoy Barman, All rights reserved.
      </p>

      <a
        href="#hero"
        className="rounded-full bg-primary/10 p-2 text-primary transition-colors hover:bg-primary/20"
      >
        <LuArrowUp size={20} />
      </a>
    </footer>
  );
};

export default Footer;
