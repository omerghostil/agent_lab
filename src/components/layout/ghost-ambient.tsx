"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const GHOST_POSITIONS = [
  { x: "12%", y: "18%", size: 18, delay: 0, duration: 38 },
  { x: "78%", y: "65%", size: 22, delay: 4, duration: 42 },
  { x: "45%", y: "82%", size: 16, delay: 8, duration: 35 },
  { x: "88%", y: "25%", size: 20, delay: 12, duration: 40 },
];

export function GhostAmbient() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("he-IL", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {GHOST_POSITIONS.map((g, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: g.x, top: g.y }}
          animate={{
            x: [0, 30, -20, 15, 0],
            y: [0, -25, 15, -10, 0],
            rotate: [0, 3, -2, 1, 0],
          }}
          transition={{
            duration: g.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: g.delay,
          }}
        >
          <Image
            src="/ghost-icon.png"
            alt=""
            width={g.size}
            height={g.size}
            className="opacity-[0.035]"
          />
        </motion.div>
      ))}

      <motion.div
        className="absolute w-[280px] h-[280px] rounded-full bg-neutral-300/10 blur-3xl"
        animate={{
          x: ["5vw", "70vw", "40vw", "5vw"],
          y: ["10vh", "60vh", "30vh", "10vh"],
        }}
        transition={{
          duration: 36,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="fixed bottom-3 left-3 flex items-center gap-2 opacity-20 select-none">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span className="font-mono text-[10px] text-neutral-400 tracking-wider uppercase">
          Ghost Online
        </span>
        <span className="font-mono text-[10px] text-neutral-500">{time}</span>
      </div>
    </div>
  );
}
