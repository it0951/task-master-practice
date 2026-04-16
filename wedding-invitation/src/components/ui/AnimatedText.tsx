"use client";

import { forwardRef, useEffect, useState } from "react";
import clsx from "clsx";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

interface AnimatedTextProps {
  children: React.ReactNode;
  className?: string;
  /** 애니메이션 지연 시간 (ms, stagger 효과용) */
  delay?: number;
  /** IntersectionObserver threshold (기본값 0.2) */
  threshold?: number;
  as?: "div" | "p" | "h1" | "h2" | "h3" | "span" | "section";
}

const AnimatedText = forwardRef<HTMLDivElement, AnimatedTextProps>(
  ({ children, className, delay = 0, threshold = 0.2, as: Tag = "div" }, forwardedRef) => {
    const { ref: observerRef, isIntersecting } = useIntersectionObserver({ threshold });
    /* SSR에서는 항상 보이는 상태로 렌더링, 클라이언트 마운트 후 애니메이션 적용 */
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
      setMounted(true);
    }, []);

    const hidden = mounted && !isIntersecting;

    return (
      <Tag
        ref={(node) => {
          (observerRef as React.MutableRefObject<HTMLDivElement | null>).current =
            node as HTMLDivElement | null;
          if (typeof forwardedRef === "function") {
            forwardedRef(node as HTMLDivElement | null);
          } else if (forwardedRef) {
            forwardedRef.current = node as HTMLDivElement | null;
          }
        }}
        className={clsx(
          "transition-all duration-700",
          mounted && isIntersecting && "animate-fade-up",
          hidden && "opacity-0 translate-y-5",
          className
        )}
        style={{ animationDelay: delay ? `${delay}ms` : undefined }}
      >
        {children}
      </Tag>
    );
  }
);

AnimatedText.displayName = "AnimatedText";

export default AnimatedText;
