import { useLayoutEffect, useRef, useState } from "react";

interface IndicatorState {
  top: number;
  visible: boolean;
  animate: boolean;
}

export function useRailIndicator(targetId: string | null, layoutKey: string) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<IndicatorState>({
    top: 0,
    visible: false,
    animate: false,
  });

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const slot = targetId
        ? container.querySelector<HTMLElement>(
            `[data-rail-id="${CSS.escape(targetId)}"]`,
          )
        : null;

      if (!slot) {
        setState((prev) =>
          prev.visible ? { ...prev, visible: false, animate: false } : prev,
        );
        return;
      }

      const slotPadding = parseFloat(getComputedStyle(slot).paddingTop);
      const top =
        slot.getBoundingClientRect().top -
        container.getBoundingClientRect().top +
        slotPadding;

      setState((prev) =>
        prev.visible && prev.top === top
          ? prev
          : { top, visible: true, animate: prev.visible },
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [targetId, layoutKey]);

  return { containerRef, ...state };
}
