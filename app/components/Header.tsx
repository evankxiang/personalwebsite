"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const [flying, setFlying] = useState(false);
  const pathname = usePathname();

  const toggleTheme = () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
  };

  const navLinks = [
    { href: "/blog", label: "blog" },
    { href: "/projects", label: "projects" },
    { href: "/scioly", label: "scioly" },
  ];

  const Title = pathname === "/" ? "h1" : "div";

  return (
    <header className="site-header">
      <Title className="site-title">
        <Link href="/" aria-label="ekx — Evan Xiang, home">
          ekx
        </Link>
        <button
          type="button"
          className="crane"
          aria-label="Unfold the crane and release a flock"
          onClick={() => setFlying(true)}
        >
          <svg
            className={flying ? "flying" : undefined}
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget) setFlying(false);
            }}
            aria-hidden="true" viewBox="0 0 64 48" fill="none"
            stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"
          >
            {flying ? <UnfoldingPaper /> : <Bird />}
            {flying && [12, -20, 32, -6, 22, -30, 4].map((rise, i) => (
              <g
                key={rise}
                className="fledgling"
                style={{
                  animationDelay: `${1.15 + i * .1}s`,
                  animationDuration: `${1.8 + (i % 3) * .22}s`,
                  transform: `translate(min(42vw, 430px), ${rise}px) scale(.3)`,
                }}
              >
                <Bird />
              </g>
            ))}
          </svg>
        </button>
      </Title>
      <div className="site-nav-wrap">
        <nav className="site-nav">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" :
                pathname.startsWith(link.href + "/") ? "location" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle dark and light mode"
        >
          <span className="theme-to-dark">dark</span>
          <span className="theme-to-light">light</span>
        </button>
      </div>
    </header>
  );
}

function UnfoldingPaper() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    let frame: number;
    function draw(now: number) {
      const elapsed = now - start;
      const t = Math.max(0, Math.min(1, elapsed / 1150, (3950 - elapsed) / 1150));
      setProgress(t);
      if (elapsed < 3950) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <Bird progress={progress} />;
}

function ease(t: number) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

function Bird({ progress = 0 }: { progress?: number }) {
  // Tuck the head, tail and wings into a diamond before opening its corners.
  const fold = ease(progress / .48);
  const corner = ease((progress - .48) / .52);
  const mix = (from: number, to: number) => from + (to - from) * fold;
  const outline = [
    [2, 16, 10, 24], [12, 10, 21, 13], [24, 27, 32, 2],
    [34, 22, 43, 13], [43, 30, 54, 24], [62, 25, 54, 24],
    [34, 39, 43, 35], [26, 45, 32, 46], [27, 37, 21, 35],
    [19, 32, 10, 24], [11, 14, 10, 24],
  ].map(([x, y, dx, dy]) => `${mix(x, dx)} ${mix(y, dy)}`);
  const tip = `${mix(61, 54)} ${mix(7, 24)}`;

  return (
    <g className="bird" fill="currentColor" fillOpacity={.09 + fold * .12}>
      <path className="far-wing" opacity={1 - fold}
        d={`M${outline[2]} L${mix(18, 32)} ${mix(4, 2)} ${outline[3]}Z`} />
      <path d={`M${outline.join(" ")}Z`} />
      <g opacity={1 - fold}>
        <path className="near-wing"
          d={`M${outline[3]} L${tip} ${outline[4]} ${outline[8]}Z M${outline[8]} L${tip}`} />
        <path fill="none" opacity={1 - ease(progress / .22)} d="M12 10 11 14M19 32 24 27 27 37 34 39 43 30 27 37" />
      </g>
      {fold > 0 && (
        <g opacity={fold} strokeWidth=".9">
          <path fill="none" d="M10 24H54M32 2V46" />
          {[0, 90, 180, 270].map((angle) => (
            <path key={angle} transform={`rotate(${angle} 32 24)`}
              fillOpacity={.15 + .45 * Math.sin(Math.PI * corner)}
              d={`M10 24 L${32 - 22 * corner} ${24 - 22 * corner} 32 2Z`} />
          ))}
        </g>
      )}
    </g>
  );
}
