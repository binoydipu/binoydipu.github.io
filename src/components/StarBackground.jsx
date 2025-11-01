import { useEffect, useState } from "react";

// Stars: id, size, x, y, opacity, animationDuration
// Meteors: id, size, x, y, delay, animationDuration

const StarBackground = () => {
  const [stars, setStars] = useState([]);
  const [meteors, setMeteors] = useState([]);

  useEffect(() => {
    generateStars();
    generateMeteors();

    const handleResize = () => {
      generateStars();
      generateMeteors();
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const generateStars = () => {
    const numberOfStars = Math.min(
      Math.floor((window.innerWidth * window.innerHeight) / 8000),
      400,
    );

    const newStars = [];

    for (let i = 0; i < numberOfStars; i++) {
      newStars.push({
        id: i,
        size: Math.random() * 2 + 0.5,
        x: Math.random() * 100,
        y: Math.random() * 100,
        opacity: Math.random() * 0.7 + 0.3,
        animationDuration: Math.random() * 6 + 3,
      });
    }

    setStars(newStars);
  };

  const generateMeteors = () => {
    const isMobile = window.innerWidth < 640;
    const numberOfMeteors = Math.max(3, Math.floor(window.innerWidth / 300)); // adjust density
    const newMeteors = [];

    for (let i = 0; i < numberOfMeteors; i++) {
      newMeteors.push({
        id: i,
        size: Math.random() * 1.5 + 0.5,
        x: Math.random() * (isMobile ? 70 : 100) - 10, // desktop (-10%) to 90%
        y: Math.random() * (isMobile ? 50 : 25),
        delay: Math.random() * 15,
        animationDuration: Math.random() * 2 + 3, // speed variation
      });
    }

    setMeteors(newMeteors);
  };


  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-transparent">
      {stars.map((star) => (
        <div
          key={`star-${star.id}`}
          className="star animate-twinkle"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            left: `${star.x}%`,
            top: `${star.y}%`,
            opacity: star.opacity,
            animationDuration: `${star.animationDuration}s`,
            boxShadow: `0 0 ${star.size * 2}px ${star.size / 2}px rgba(255, 255, 255, 0.3)`,
          }}
        />
      ))}

      {meteors.map((meteor) => (
        <div
          key={`meteor-${meteor.id}`}
          className="meteor animate-meteor"
          style={{
            width: `${meteor.size * 80}px`,
            height: `${meteor.size}px`,
            left: `${meteor.x}%`,
            top: `${meteor.y}%`,
            animationDuration: `${meteor.animationDuration}s`,
            animationDelay: `${meteor.delay}s`,
          }}
       />
      ))}
    </div>
  );
};

export default StarBackground;
