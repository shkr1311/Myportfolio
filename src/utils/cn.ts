/* ============================================
   Krishna Sharma Portfolio — Class Name Utility
   clsx + tailwind-merge for conditional classes
   ============================================ */

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind CSS classes with conflict resolution.
 * Combines clsx for conditional classes with tailwind-merge
 * to properly handle Tailwind class conflicts.
 *
 * @example
 * cn("px-4 py-2", isActive && "bg-cyan-500", className)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
