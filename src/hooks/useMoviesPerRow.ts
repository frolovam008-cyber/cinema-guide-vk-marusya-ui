import { useState, useLayoutEffect, useEffect } from "react";
import type { RefObject } from "react";

export const useMoviesPerRow = <T extends HTMLElement>(
  containerRef: RefObject<T | null>,
) => {
  const [itemsPerRow, setItemsPerRow] = useState<number>(1);

  // useLayoutEffect чтобы сразу посчитать колонки до первого рендера
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const calculate = () => {
      const styles = window.getComputedStyle(container);
      const templateColumns = styles.gridTemplateColumns; // "224px 224px 224px ..."
      if (!templateColumns) return;

      const count = templateColumns.split(" ").length;
      setItemsPerRow(Math.max(count, 1));
    };

    calculate();
  }, [containerRef]);

  // ResizeObserver для обновления при изменении размеров
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const calculate = () => {
      const styles = window.getComputedStyle(container);
      const templateColumns = styles.gridTemplateColumns;
      if (!templateColumns) return;

      const count = templateColumns.split(" ").length;
      setItemsPerRow(Math.max(count, 1));
    };

    const resizeObserver = new ResizeObserver(calculate);
    resizeObserver.observe(container);

    return () => resizeObserver.disconnect();
  }, [containerRef]);

  return itemsPerRow;
};
