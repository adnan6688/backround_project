import { useEffect, useState } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function BackgroundParticles() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    loadSlim(window.tsParticles).then(() => {
      setInit(true);
    });
  }, []);

  if (!init) return null;

  return (
    <Particles
      options={{
        fullScreen: { enable: true, zIndex: -1 },
        background: { color: "#020617" },
        particles: {
          number: { value: 100 },
          color: { value: "#fffb00" },
          shape: { type: "triangle" },
          opacity: { value: 0.8 },
          size: { value: { min: 2, max: 4 } },
          move: {
            enable: true,
            speed: 1,
          },
        },
      }}
    />
  );
}