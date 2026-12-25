import { Column } from "@/app/types";

export function filterColumns(columns: Column[], search: string): Column[] {
  if (!search.trim()) return columns;

  const q = search.toLowerCase();

  return columns.map((col) => ({
    ...col,
    cards: col.cards.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description?.toLowerCase().includes(q) ||
        c.tags?.some((t) => t.toLowerCase().includes(q))
    ),
  }));
}
