export type Priority = "low" | "medium" | "high";
export type ColumnId = "backlog" | "today" | "in-progress" | "done";

export interface Card {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  columnId: ColumnId;
  createdAt: string;
  tags?: string[];
}

export interface Column {
  id: ColumnId;
  title: string;
  cards: Card[];
}
