import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatPrice = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const detectLocale = (acceptLanguage?: string) => {
  if (!acceptLanguage) return "en";
  if (acceptLanguage.toLowerCase().includes("pt")) return "pt";
  return "en";
};
