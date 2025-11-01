import { useState, useRef, useEffect } from "react";
import { cn } from "../lib/utils";

const Tooltip = ({ text, children }) => {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState("top"); // "top" or "bottom"
  const tooltipRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (visible && tooltipRef.current && wrapperRef.current) {
      const tooltipRect = tooltipRef.current.getBoundingClientRect();
      const wrapperRect = wrapperRef.current.getBoundingClientRect();

      // Check if enough space above
      if (wrapperRect.top < tooltipRect.height + 8) {
        setPosition("bottom");
      } else {
        setPosition("top");
      }
    }
  }, [visible]);

  return (
    <div
      ref={wrapperRef}
      className="relative inline-block"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}

      <div
        ref={tooltipRef}
        className={cn(
          "pointer-events-none absolute left-1/2 rounded bg-background/90 px-3 py-1 text-sm whitespace-nowrap text-foreground shadow-md transition-all duration-200 ease-out",
          visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
          position === "top"
            ? "bottom-full mb-2 -translate-x-1/2"
            : "top-full mt-2 -translate-x-1/2",
        )}
      >
        {text}
      </div>
    </div>
  );
};

export default Tooltip;
