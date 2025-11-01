import { useEffect, useRef, useState } from "react";

const ScrollFadeIn = ({ children }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target); // only animate once
          }
        });
      },
      { threshold: 0.15 }, // triggers when ~15% visible
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-opacity duration-700 ease-out ${
        visible ? "animate-fade-in" : "translate-y-5 opacity-0"
      }`}
    >
      {children}
    </div>
  );
};

export default ScrollFadeIn;
