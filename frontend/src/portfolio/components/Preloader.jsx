import { useEffect, useRef, useState } from "react";
import { state } from "@/portfolio/loop";
import { PROFILE } from "@/portfolio/data";

const LAUNCH_MS = 2600;

// the loading screen is the launch: the count runs on real load progress, then we fly
export const Preloader = ({ skyReady, onLift }) => {
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState("Systems check");
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  const loaded = useRef(0);
  const bumped = useRef({ fonts: false, sky: false });

  useEffect(() => {
    const bump = (k) => {
      if (bumped.current[k]) return;
      bumped.current[k] = true;
      loaded.current = Math.min(100, loaded.current + 50);
    };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => bump("fonts"));
    if (skyReady) bump("sky");
    const t = setTimeout(() => { loaded.current = 100; }, 5000);
    return () => clearTimeout(t);
  }, [skyReady]);

  useEffect(() => {
    let shown = 0, raf = 0, launched = false, timer = 0, last = performance.now();
    const fly = (t0) => (now) => {
      const t = Math.min(1, (now - t0) / LAUNCH_MS);
      state.launchT = t;
      if (t > 0.12) setStatus("Liftoff");
      if (t > 0.5 && !launched) {
        launched = true;
        setDone(true);
        onLift();
      }
      if (t < 1) raf = requestAnimationFrame(fly(t0));
      else { state.launchT = 1; setGone(true); }
    };
    const pre = (now) => {
      const dt = Math.min(100, now - last);
      last = now;
      shown = Math.min(loaded.current, shown + dt * 0.07);
      if (loaded.current >= 100 && shown > 99) shown = 100;
      setCount(Math.min(99, Math.round(shown)));
      if (shown >= 99.5) {
        timer = setTimeout(() => {
          setCount(100);
          setStatus("Ignition");
          raf = requestAnimationFrame(fly(performance.now()));
        }, 220);
      } else raf = requestAnimationFrame(pre);
    };
    raf = requestAnimationFrame(pre);
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); };
  }, [onLift]);

  if (gone) return null;
  return (
    <div className={`preloader${done ? " done" : ""}`} data-testid="preloader">
      <div className="pre-inner">
        <p className="pre-mark">{PROFILE.full}</p>
        <div className="pre-rule"><span style={{ right: `${100 - count}%` }} /></div>
        <div className="pre-foot">
          <span className="pre-status" data-testid="preloader-status">{status}</span>
          <span className="pre-count" data-testid="preloader-count">{String(count).padStart(2, "0")}</span>
        </div>
      </div>
    </div>
  );
};
