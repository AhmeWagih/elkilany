import type { ReactNode, MouseEvent } from "react";
import { useCallback, useState } from "react";

interface SpaceLayoutProps {
  children: ReactNode;
}

interface CursorPosition {
  x: number;
  y: number;
  visible: boolean;
}

export default function SpaceLayout({ children }: SpaceLayoutProps) {
  const [cursor, setCursor] = useState<CursorPosition>({
    x: 0,
    y: 0,
    visible: false,
  });

  const handleMouseMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    setCursor({
      x,
      y,
      visible: true,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setCursor((prev) => ({
      ...prev,
      visible: false,
    }));
  }, []);

  return (
    <div
      className="space-layout"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="space-layout-waves" aria-hidden="true" />
      <div
        className={`space-layout-cursor-dot${
          cursor.visible ? " space-layout-cursor-dot--visible" : ""
        }`}
        style={{
          transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)`,
        }}
      />
      <div className="space-layout-content">{children}</div>
    </div>
  );
}

