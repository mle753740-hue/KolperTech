import { useEffect, useRef, useState } from 'react';

/**
 * Hook kích hoạt hiệu ứng hiện dần một lần khi người dùng cuộn tới vùng nội dung.
 * Tự động hiển thị ngay nếu người dùng bật tùy chọn giảm chuyển động (prefers-reduced-motion)
 * hoặc trong môi trường không hỗ trợ IntersectionObserver.
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  threshold = 0.14
) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
    return typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -48px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible, threshold]);

  return { ref, isVisible };
}
