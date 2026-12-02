import { ReactNode, useEffect, useRef, useState } from 'react';

interface TypedTextProps {
  text: string;
  /** Maximum total typing duration in ms so long text stays snappy */
  maxDurationMs?: number;
  /** Delay before typing starts once visible */
  delayMs?: number;
  /** Show blinking cursor after typing finishes */
  keepCursor?: boolean;
  /** Show cursor while actively typing */
  cursorWhileTyping?: boolean;
  /** Trigger immediately on mount rather than waiting for scroll intersection */
  immediate?: boolean;
  className?: string;
  /** Optional custom renderer for the visible slice (e.g. highlighting a substring) */
  renderTyped?: (visibleText: string, isComplete: boolean) => ReactNode;
}

export function TypedText({
  text,
  maxDurationMs = 520,
  delayMs = 0,
  keepCursor = false,
  cursorWhileTyping = true,
  immediate = false,
  className = '',
  renderTyped,
}: TypedTextProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const [hasEntered, setHasEntered] = useState(immediate);
  const [charCount, setCharCount] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return text.length;
    }
    return 0;
  });

  // Reset if text prop changes (e.g., switching Experience tabs)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCharCount(text.length);
      return;
    }
    setCharCount(0);
  }, [text]);

  useEffect(() => {
    if (immediate) {
      setHasEntered(true);
      return;
    }
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  useEffect(() => {
    if (!hasEntered) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCharCount(text.length);
      return;
    }

    let timerId: number | undefined;
    let startTimerId: number | undefined;
    const totalChars = text.length;
    if (totalChars === 0) return;

    const stepMs = Math.max(10, Math.min(42, Math.floor(maxDurationMs / totalChars)));
    const charsPerTick = stepMs <= 12 && totalChars > 60 ? Math.ceil(totalChars / 42) : 1;

    startTimerId = window.setTimeout(() => {
      timerId = window.setInterval(() => {
        setCharCount((prev) => {
          const next = Math.min(totalChars, prev + charsPerTick);
          if (next >= totalChars && timerId !== undefined) {
            window.clearInterval(timerId);
          }
          return next;
        });
      }, stepMs);
    }, delayMs);

    return () => {
      if (startTimerId !== undefined) window.clearTimeout(startTimerId);
      if (timerId !== undefined) window.clearInterval(timerId);
    };
  }, [hasEntered, text, maxDurationMs, delayMs]);

  const isComplete = charCount >= text.length;
  const visibleSlice = text.slice(0, charCount);
  const showCursor = keepCursor || (hasEntered && !isComplete && cursorWhileTyping);

  const cursorEl = showCursor ? (
    <span
      className={`inline-block w-[3px] h-[0.82em] bg-[#64ffda] ml-1.5 align-middle translate-y-[-0.04em] ${
        isComplete && keepCursor ? 'animate-cursor-blink' : ''
      }`}
      aria-hidden="true"
    />
  ) : null;

  return (
    <span ref={containerRef} className={`relative inline-block ${className}`}>
      {/* Invisible full text reserves exact final dimensions to prevent layout shift */}
      <span className="invisible select-none" aria-hidden="true">
        {renderTyped ? renderTyped(text, true) : text}
        {keepCursor && (
          <span className="inline-block w-[3px] h-[0.82em] ml-1.5 align-middle" />
        )}
      </span>

      {/* Screen-reader full text */}
      <span className="sr-only select-none">{text}</span>

      {/* Visible typed layer */}
      <span className="absolute inset-0" aria-hidden="true">
        {renderTyped ? renderTyped(visibleSlice, isComplete) : visibleSlice}
        {cursorEl}
      </span>
    </span>
  );
}
