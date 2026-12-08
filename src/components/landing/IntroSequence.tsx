import { COPY } from "@/lib/site";

const SLICES = 7;
const SLICE = 100 / SLICES;

/**
 * Decorative brand intro: the existing logo assembles from horizontal fragments
 * under a scan line. Hidden unless INTRO_SCRIPT enables it (see lib/intro.ts).
 */
export default function IntroSequence() {
  return (
    <div className="intro">
      <div aria-hidden="true" className="intro-logo">
        {Array.from({ length: SLICES }, (_, i) => (
          <span
            key={i}
            className="intro-slice"
            style={
              {
                clipPath: `inset(${i * SLICE}% 0 ${100 - (i + 1) * SLICE}% 0)`,
                "--from": `${(i % 2 ? 1 : -1) * (14 + ((i * 11) % 23))}%`,
                animationDelay: `${((i * 3) % SLICES) * 45}ms`,
              } as React.CSSProperties
            }
          />
        ))}
        <span className="intro-scan" />
      </div>
      <button type="button" data-intro-skip className="btn btn-secondary intro-skip">
        <span lang="en" className="intro-en">{COPY.en.intro.skip}</span>
        <span lang="es" className="intro-es">{COPY.es.intro.skip}</span>
      </button>
    </div>
  );
}
