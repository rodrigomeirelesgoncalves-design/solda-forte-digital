import { SPAWN_VALUES } from "./constants";

export function pickNextValue(): number {
  return SPAWN_VALUES[Math.floor(Math.random() * SPAWN_VALUES.length)];
}
