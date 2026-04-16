import { useEffect, useRef, useState } from "react";

interface UseIntersectionObserverOptions {
  /** 요소가 몇 % 보일 때 감지할지 (0~1, 기본값 0.2) */
  threshold?: number;
  /** 루트 마진 */
  rootMargin?: string;
  /** 한 번 감지되면 이후 관찰 중단 여부 (기본값 true) */
  triggerOnce?: boolean;
}

interface UseIntersectionObserverReturn {
  ref: React.RefObject<HTMLDivElement>;
  isIntersecting: boolean;
}

export function useIntersectionObserver({
  threshold = 0.2,
  rootMargin = "0px",
  triggerOnce = true,
}: UseIntersectionObserverOptions = {}): UseIntersectionObserverReturn {
  const ref = useRef<HTMLDivElement>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          /* 한 번 감지 후 관찰 중단 */
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setIsIntersecting(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold, rootMargin, triggerOnce]);

  return { ref, isIntersecting };
}
