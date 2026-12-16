import { useEffect, useRef } from "react";

/**
 * Cursor personalizado (apenas em dispositivos com rato).
 *
 * O ciclo de animação pára assim que o ponto e o anel alcançam a posição do
 * rato, e volta a arrancar no próximo `mousemove` — evita um `requestAnimationFrame`
 * perpétuo a 60 fps enquanto a página está parada.
 */
const CursorFollower = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduceMotion.matches) return;

    document.documentElement.classList.add("has-custom-cursor");

    const mouse = { x: -100, y: -100 };
    const dot = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let raf = 0;

    const draw = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dot.x - 5}px, ${dot.y - 5}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x - 22}px, ${ring.y - 22}px, 0)`;
      }
    };

    const tick = () => {
      dot.x += (mouse.x - dot.x) * 0.35;
      dot.y += (mouse.y - dot.y) * 0.35;
      ring.x += (mouse.x - ring.x) * 0.08;
      ring.y += (mouse.y - ring.y) * 0.08;
      draw();

      const done =
        Math.abs(mouse.x - dot.x) < 0.1 &&
        Math.abs(mouse.y - dot.y) < 0.1 &&
        Math.abs(mouse.x - ring.x) < 0.1 &&
        Math.abs(mouse.y - ring.y) < 0.1;

      raf = done ? 0 : requestAnimationFrame(tick);
    };

    const start = () => {
      if (!raf && !document.hidden) raf = requestAnimationFrame(tick);
    };

    const move = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      start();
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, [data-magnetic]")) {
        ringRef.current?.classList.add("scale-[2.5]", "opacity-50");
        dotRef.current?.classList.add("scale-0");
      }
    };

    const handleOut = () => {
      ringRef.current?.classList.remove("scale-[2.5]", "opacity-50");
      dotRef.current?.classList.remove("scale-0");
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", handleOver, { passive: true });
    document.addEventListener("mouseout", handleOut, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
      document.removeEventListener("visibilitychange", onVisibility);
      document.documentElement.classList.remove("has-custom-cursor");
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2.5 w-2.5 rounded-full bg-primary will-change-transform"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-11 w-11 rounded-full border border-primary/50 transition-[opacity] duration-200 will-change-transform"
      />
    </div>
  );
};

export default CursorFollower;
