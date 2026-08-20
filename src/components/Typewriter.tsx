import { useEffect, useState } from "react";

/** Letter-by-letter reveal. No cursor, ever. Text stays perfectly stable. */
export function Typewriter({
  text,
  speed = 28,
  delay = 0,
  className = "",
}: {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setCount(text.length);
      return;
    }
    setCount(0);
    let id: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      id = setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            clearInterval(id);
            return c;
          }
          return c + 1;
        });
      }, speed);
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [text, speed, delay]);

  return (
    <span className={className}>
      {/* reserve final size so nothing shifts while typing */}
      <span className="invisible block h-0 overflow-hidden" aria-hidden="true">
        {text}
      </span>
      <span aria-label={text}>{text.slice(0, count)}</span>
    </span>
  );
}