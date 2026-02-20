import type { Bag, Coffee } from "../types/domain";

const formatDate = (input?: string) => {
  if (!input) return "";
  const parsed = new Date(input);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString(undefined, { month: "short", day: "numeric" });
};

export const bagDisplayName = (bag: Bag, coffeeById?: Map<string, Coffee>) => {
  if (bag.label?.trim()) return bag.label.trim();

  const coffeeName = coffeeById?.get(bag.coffeeId)?.name;
  const openDate = formatDate(bag.openDate);

  if (coffeeName && openDate) return `${coffeeName} • Opened ${openDate}`;
  if (coffeeName) return coffeeName;
  return "Untitled Bag";
};
