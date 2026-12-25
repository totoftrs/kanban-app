import { ColumnId, Priority } from "@/app/types";

export const COLUMNS: { id: ColumnId; label: string }[] = [
  { id: "backlog", label: "Backlog" },
  { id: "today", label: "Aujourd'hui" },
  { id: "in-progress", label: "En cours" },
  { id: "done", label: "Fait" },
];

export const PRIORITIES: { value: Priority; label: string }[] = [
  { value: "low", label: "Faible" },
  { value: "medium", label: "Moyen" },
  { value: "high", label: "Élevée" },
];
