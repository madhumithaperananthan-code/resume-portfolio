import { useEffect, useRef } from "react";
import { createSky } from "@/portfolio/sky/scene";
import { subscribe } from "@/portfolio/loop";

export const SkyCanvas = ({ onReady }) => {
  const ref = useRef(null);

  useEffect(() => {
    let sky;
    try {
      sky = createSky(ref.current);
    } catch (e) {
      document.body.classList.add("no-webgl");
      onReady?.();
      return undefined;
    }
    sky.bindWorlds();
    const unsub = subscribe((s, now) => sky.update(s, now));
    onReady?.();
    return () => {
      unsub();
      sky.dispose();
    };
  }, [onReady]);

  return (
    <>
      <canvas id="sky-canvas" ref={ref} data-testid="sky-canvas" />
      <div id="sky-fallback" />
      <div className="vignette" />
      <div className="grain" />
    </>
  );
};
