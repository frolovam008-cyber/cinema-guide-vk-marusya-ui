import React, { useState, useEffect } from "react";
import clsx from "clsx";
import "./Tooltip.scss";

interface TooltipProps {
  text: string;
  position?: "right" | "top" | "bottom";
  active?: boolean;
  delay?: number;
}

export const Tooltip: React.FC<TooltipProps> = ({
  text,
  position = "right",
  active = false,
  delay = 100,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timeout: number;

    if (active) {
      timeout = window.setTimeout(() => setVisible(true), delay);
    } else {
      // убираем синхронный вызов setState
      timeout = window.setTimeout(() => setVisible(false), 0);
    }

    return () => clearTimeout(timeout);
  }, [active, delay]);

  return (
    <div
      className={clsx(
        "tooltip",
        `tooltip-${position}`,
        visible ? "active" : "inactive",
      )}
    >
      <span className="tooltip-text">{text}</span>
      <span className="tooltip-arrow" />
    </div>
  );
};
