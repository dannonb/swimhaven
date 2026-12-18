// Small pool-themed decorative pieces used across the page.

/** Wavy edge between sections: sits on the bottom edge, or the top edge when `flip`. */
export function Wave({ color, flip = false }: { color: string; flip?: boolean }) {
  return (
    <div className={`wave ${flip ? "wave-down" : "wave-up"}`} aria-hidden="true">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
        <path
          d="M0 50 C 180 10 360 10 540 45 S 900 85 1080 50 S 1350 10 1440 35 V90 H0 Z"
          fill={color}
          opacity="0.45"
        />
        <path
          d="M0 62 C 200 30 380 40 560 62 S 920 92 1100 62 S 1340 32 1440 55 V90 H0 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}

/** Pool waterline mosaic tile band. */
export function TileBand() {
  return <div className="tile-band" aria-hidden="true" />;
}

/** Big scrolling ticker band. */
export function Marquee({ items }: { items: string[] }) {
  const row = (
    <div className="marquee-row">
      {items.map((t) => (
        <span key={t} className="marquee-item">
          {t}
          <svg viewBox="0 0 24 24" className="marquee-star" aria-hidden="true">
            <path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" />
          </svg>
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee" aria-label={items.join(", ")}>
      <div className="marquee-track" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  );
}

/** Rising bubbles for water sections. */
export function Bubbles({ count = 14 }: { count?: number }) {
  return (
    <div className="bubbles" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        // deterministic pseudo-random spread so server and client match
        const left = (i * 37 + 11) % 100;
        const size = 6 + ((i * 13) % 18);
        const dur = 9 + ((i * 7) % 9);
        const delay = -((i * 5) % 14);
        return (
          <span
            key={i}
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              animationDuration: `${dur}s`,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}
