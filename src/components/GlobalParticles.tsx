import React, { useMemo } from "react";
import "./styles/GlobalParticles.css";

// All tech icons used as floating particles
const ICONS = [
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
];

// Seeded random — stable across renders (no re-shuffle on re-render)
function seededRandom(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

const COUNT = 48; // total floating particles

const GlobalParticles: React.FC = () => {
  const particles = useMemo(() => {
    return Array.from({ length: COUNT }, (_, i) => {
      const r = (offset: number) => seededRandom(i * 37 + offset);
      return {
        id: i,
        icon: ICONS[i % ICONS.length],
        size: r(0) * 30 + 18,          // 18–48 px
        left: r(1) * 100,              // 0–100 %
        top: r(2) * 110 - 5,           // -5–105 % (some off-edge)
        duration: r(3) * 18 + 12,      // 12–30 s
        delay: r(4) * -25,             // stagger start
        driftX: (r(5) - 0.5) * 160,   // ±80 px
        driftY: (r(6) - 0.5) * 160,
        rotateStart: r(7) * 360,
        rotateEnd: (r(8) - 0.5) * 180,
        opacity: r(9) * 0.13 + 0.04,  // 0.04–0.17 (very subtle)
      };
    });
  }, []);

  return (
    <div className="global-particles-layer" aria-hidden="true">
      {particles.map((p) => (
        <img
          key={p.id}
          src={p.icon}
          alt=""
          className="gp-icon"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}%`,
            top: `${p.top}%`,
            opacity: p.opacity,
            "--gp-drift-x": `${p.driftX}px`,
            "--gp-drift-y": `${p.driftY}px`,
            "--gp-rotate-start": `${p.rotateStart}deg`,
            "--gp-rotate-delta": `${p.rotateEnd}deg`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
};

export default GlobalParticles;
