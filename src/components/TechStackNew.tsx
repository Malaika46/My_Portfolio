import "./styles/TechStackNew.css";
import React, { useEffect, useRef } from "react";

interface TechItem {
  name: string;
  icon: string;
  url: string;
}

interface TechCategory {
  title: string;
  className: string;
  items: TechItem[];
}

// All tech icons — used both in grid AND as floating background icons
const allIcons: TechItem[] = [
  { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", url: "#" },
  { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", url: "#" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", url: "#" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", url: "#" },
  { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg", url: "#" },
  { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", url: "#" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", url: "#" },
  { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", url: "#" },
  { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg", url: "#" },
  { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg", url: "#" },
  { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg", url: "#" },
  { name: "Laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg", url: "#" },
  { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg", url: "#" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", url: "#" },
  { name: "Oracle", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg", url: "#" },
  { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg", url: "#" },
];

// Floating bg icons — duplicate + shuffle for variety
const floatingIcons = [...allIcons, ...allIcons, ...allIcons].map((icon, i) => ({
  ...icon,
  id: i,
  size: Math.random() * 32 + 24,            // 24–56px
  x: Math.random() * 100,                    // % left
  y: Math.random() * 100,                    // % top
  duration: Math.random() * 14 + 10,         // 10–24s
  delay: Math.random() * -20,                // stagger
  driftX: (Math.random() - 0.5) * 120,       // drift range
  driftY: (Math.random() - 0.5) * 120,
  rotate: Math.random() * 360,
  rotateEnd: Math.random() * 360 - 180,
  opacity: Math.random() * 0.18 + 0.06,
}));

const techCategories: TechCategory[] = [
  {
    title: "Frontend Development",
    className: "cat-frontend",
    items: [
      { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", url: "https://react.dev" },
      { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", url: "https://nextjs.org" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg", url: "https://tailwindcss.com" },
      { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
      { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
      { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg", url: "https://getbootstrap.com" },
    ]
  },
  {
    title: "Languages",
    className: "cat-languages",
    items: [
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", url: "https://python.org" },
      { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", url: "https://www.java.com" },
      { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg", url: "https://isocpp.org" },
      { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg", url: "https://en.cppreference.com/w/c" },
      { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg", url: "https://www.php.net" },
    ]
  },
  {
    title: "Backend & Database",
    className: "cat-backend",
    items: [
      { name: "Laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg", url: "https://laravel.com" },
      { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg", url: "https://firebase.google.com" },
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", url: "https://www.mysql.com" },
      { name: "Oracle", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg", url: "https://www.oracle.com" },
    ]
  },
  {
    title: "Tools",
    className: "cat-tools",
    items: [
      { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg", url: "https://postman.com" },
      { name: "MS Office", icon: "https://img.icons8.com/color/48/microsoft-office-2019.png", url: "https://www.microsoft.com/microsoft-365" },
    ]
  }
];

const TechStackNew = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Mouse-follow glow on bento cards
  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll(".bento-card") as NodeListOf<HTMLElement>;
    if (!cards) return;

    const handleMove = (e: MouseEvent) => {
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="techstack-new" ref={sectionRef}>

      {/* ── Animated floating icons background ── */}
      <div className="ts-floating-bg">
        <div className="ts-grid-overlay"></div>
        <div className="ts-glow ts-glow-a"></div>
        <div className="ts-glow ts-glow-b"></div>

        {floatingIcons.map((icon) => (
          <img
            key={icon.id}
            src={icon.icon}
            alt=""
            aria-hidden="true"
            className="ts-float-icon"
            style={{
              width: `${icon.size}px`,
              height: `${icon.size}px`,
              left: `${icon.x}%`,
              top: `${icon.y}%`,
              opacity: icon.opacity,
              "--drift-x": `${icon.driftX}px`,
              "--drift-y": `${icon.driftY}px`,
              "--rotate-start": `${icon.rotate}deg`,
              "--rotate-end": `${icon.rotateEnd}deg`,
              animationDuration: `${icon.duration}s`,
              animationDelay: `${icon.delay}s`,
            } as React.CSSProperties}
          />
        ))}

        {/* Section blends */}
        <div className="ts-fade-top"></div>
        <div className="ts-fade-bottom"></div>
      </div>

      {/* ── Main content ── */}
      <div className="techstack-content">
        <h2>Tech Stack</h2>

        <div className="techstack-bento-grid">
          {techCategories.map((cat, ci) => (
            <div key={ci} className={`bento-card ${cat.className}`}>
              <div className="card-mouse-glow"></div>
              <h3 className="category-title">{cat.title}</h3>
              <div className="tech-items-grid">
                {cat.items.map((tech, ti) => (
                  <a
                    key={ti}
                    href={tech.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tech-card-item"
                    title={tech.name}
                    data-cursor="disable"
                    style={{ "--anim-delay": `${(ci * 4 + ti) * 0.07}s` } as React.CSSProperties}
                  >
                    <div className="tech-icon-box">
                      <img src={tech.icon} alt={tech.name} />
                    </div>
                    <span className="tech-label">{tech.name}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStackNew;
