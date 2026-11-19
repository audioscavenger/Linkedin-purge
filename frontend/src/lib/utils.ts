/**
 * Class-name merge helper.
 *
 * Dependencies: `clsx` (conditional class assembly) and `tailwind-merge` (resolves
 * conflicting Tailwind utility classes so the last one wins). This is the seam every
 * shadcn/ui component uses to compose its className prop; consumers (Dashboard, App)
 * rely on it so variant classes and caller overrides combine predictably.
 */
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge conditional class values and resolve Tailwind conflicts.
 * @param inputs - Class values (strings, objects, arrays) accepted by clsx.
 * @returns A single deduplicated class string.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
