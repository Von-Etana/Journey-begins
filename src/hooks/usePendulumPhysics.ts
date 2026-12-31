"use client";

import { useCallback, useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface PendulumState {
  angle: number;
  velocity: number;
}

const STIFFNESS = 38;
const DAMPING = 2.1;
const MAX_ANGLE = 7;

/**
 * 60fps damped-spring pendulum physics around each garment's hanger hook.
 * Mutates element transforms directly to guarantee zero React re-renders
 * during animation, and sleeps automatically once every garment settles.
 */
export function usePendulumPhysics(count: number) {
  const prefersReducedMotion = useReducedMotion();
  const statesRef = useRef<PendulumState[]>(
    Array.from({ length: count }, () => ({ angle: 0, velocity: 0 }))
  );
  const nodesRef = useRef<(HTMLDivElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const tick = useCallback((now: number) => {
    const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
    lastTimeRef.current = now;

    let anyMoving = false;

    for (let i = 0; i < statesRef.current.length; i++) {
      const s = statesRef.current[i];
      const accel = -STIFFNESS * s.angle - DAMPING * s.velocity;
      s.velocity += accel * dt;
      s.angle += s.velocity * dt;

      if (s.angle > MAX_ANGLE) {
        s.angle = MAX_ANGLE;
        s.velocity *= -0.3;
      } else if (s.angle < -MAX_ANGLE) {
        s.angle = -MAX_ANGLE;
        s.velocity *= -0.3;
      }

      if (Math.abs(s.angle) < 0.015 && Math.abs(s.velocity) < 0.02) {
        s.angle = 0;
        s.velocity = 0;
      } else {
        anyMoving = true;
      }

      const node = nodesRef.current[i];
      if (node) {
        node.style.transform =
          s.angle === 0 ? "rotate(0deg)" : `rotate(${s.angle.toFixed(3)}deg)`;
      }
    }

    if (anyMoving) {
      rafRef.current = window.requestAnimationFrame(tick);
    } else {
      rafRef.current = null;
    }
  }, []);

  const ensureRunning = useCallback(() => {
    if (rafRef.current !== null || prefersReducedMotion) return;
    lastTimeRef.current = performance.now();
    rafRef.current = window.requestAnimationFrame(tick);
  }, [prefersReducedMotion, tick]);

  const registerNode = useCallback(
    (index: number) => (el: HTMLDivElement | null) => {
      nodesRef.current[index] = el;
    },
    []
  );

  const nudge = useCallback(
    (index: number, impulse: number) => {
      if (prefersReducedMotion) return;
      const state = statesRef.current[index];
      if (!state) return;
      state.velocity = Math.max(-42, Math.min(42, state.velocity + impulse));
      ensureRunning();
    },
    [ensureRunning, prefersReducedMotion]
  );

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return { registerNode, nudge };
}
