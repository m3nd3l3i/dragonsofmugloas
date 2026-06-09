import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { SESSION_DEAD_MESSAGES } from "../constants/game";

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function round(value, decimals = 0) {
  if (value === undefined || value === null) return 0;
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

export const isSessionDead = (err) => SESSION_DEAD_MESSAGES.some((msg) => err.message.includes(msg));
