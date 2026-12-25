"use client";

import { useState, useEffect } from "react";
import { Card, Column, ColumnId, Priority } from "@/app/types";
import { initialColumns } from "@/app/data/initial";
import { STORAGE_KEY } from "@/app/constants/storage";

export interface NewCardInput {
  title: string;
  description: string;
  priority: Priority;
  columnId: ColumnId;
  tags: string;
}

export function useColumns() {
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setColumns(JSON.parse(saved));
      } catch {
        setColumns(initialColumns);
      }
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(columns));
    }
  }, [columns, loaded]);

  function addCard(input: NewCardInput) {
    const card: Card = {
      id: crypto.randomUUID(),
      title: input.title.trim(),
      description: input.description.trim() || undefined,
      priority: input.priority,
      columnId: input.columnId,
      createdAt: new Date().toISOString().slice(0, 10),
      tags: input.tags
        ? input.tags.split(",").map((t) => t.trim()).filter(Boolean)
        : undefined,
    };

    setColumns((cols) =>
      cols.map((col) =>
        col.id === input.columnId
          ? { ...col, cards: [...col.cards, card] }
          : col
      )
    );
  }

  function updateCard(id: string, input: NewCardInput) {
    setColumns((cols) =>
      cols.map((col) => ({
        ...col,
        cards: col.cards.map((card) =>
          card.id === id
            ? {
              ...card,
              title: input.title.trim(),
              description: input.description.trim() || undefined,
              priority: input.priority,
              columnId: input.columnId,
              tags: input.tags
                ? input.tags.split(",").map((t) => t.trim()).filter(Boolean)
                : undefined,
            }
            : card
        ),
      }))
    );

  }

  function deleteCard(id: string) {
    setColumns((cols) => cols.map(col => ({
      ...col,
      cards: col.cards.filter(card => card.id !== id)
    })))
  }


  return { columns, addCard, updateCard, deleteCard };
}
