import { useEffect, useRef } from "react";

type Handler = () => void;

export function useOutsideClick(
  ref: React.RefObject<HTMLElement | null>,
  handler: Handler
) {
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  });

  useEffect(() => {
    const listener = (event: PointerEvent) => {
      if (!ref.current) return;
      if (ref.current.contains(event.target as Node)) return;

      handlerRef.current();
    };

    document.addEventListener("pointerdown", listener);

    return () => {
      document.removeEventListener("pointerdown", listener);
    };
  }, [ref]);
}
//  * Хук для отслеживания клика вне элемента
//  * @param ref - ref на элемент
//  * @param handler - функция, вызываемая при клике вне
//  */

