import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export const Reveal = ({ children, delay = 0, y = 36, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, delay, ease }}
  >
    {children}
  </motion.div>
);

export const MaskLine = ({ children, delay = 0, className = "" }) => (
  <span className="block overflow-hidden pb-[0.08em]">
    <motion.span
      className={`block ${className}`}
      initial={{ y: "105%" }}
      animate={{ y: 0 }}
      transition={{ duration: 1.1, delay, ease }}
    >
      {children}
    </motion.span>
  </span>
);

const untilMidnight = () => {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  return Math.max(0, Math.floor((end - now) / 1000));
};

let listeners = new Set();
let globalTimer = null;
let currentLeft = untilMidnight();

function notifyAll() {
  currentLeft = untilMidnight();
  listeners.forEach((fn) => fn(currentLeft));
}

function subscribe(fn) {
  listeners.add(fn);
  if (!globalTimer) {
    globalTimer = setInterval(notifyAll, 1000);
  }
  return () => {
    listeners.delete(fn);
    if (listeners.size === 0 && globalTimer) {
      clearInterval(globalTimer);
      globalTimer = null;
    }
  };
}

export const useCountdown = () => {
  const [left, setLeft] = useState(currentLeft);
  useEffect(() => {
    setLeft(currentLeft);
    return subscribe(setLeft);
  }, []);
  const pad = (n) => String(n).padStart(2, "0");
  return [pad(Math.floor(left / 3600)), pad(Math.floor((left % 3600) / 60)), pad(left % 60)];
};
