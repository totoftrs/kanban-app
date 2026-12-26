import { Column } from "@/app/types";

export const initialColumns: Column[] = [
  {
    id: "backlog",
    title: "Backlog",
    cards: [
      {
        id: "c1",
        title: "Lire \"Deep Work\"",
        priority: "medium",
        columnId: "backlog",
        createdAt: "2026-12-20",
        tags: ["lecture"],
      },
      {
        id: "c2",
        title: "Préparer la présentation du projet",
        description: "Slides pour la réunion de vendredi",
        priority: "high",
        columnId: "backlog",
        createdAt: "2026-12-20",
        tags: ["travail"],
      },
    ],
  },
  {
    id: "today",
    title: "Aujourd'hui",
    cards: [
      {
        id: "c3",
        title: "Répondre aux emails",
        priority: "medium",
        columnId: "today",
        createdAt: "2026-12-20",
        tags: ["admin"],
      },
    ],
  },
  {
    id: "in-progress",
    title: "En cours",
    cards: [
      {
        id: "c4",
        title: "Construire le Kanban perso",
        priority: "high",
        columnId: "in-progress",
        createdAt: "2026-12-20",
        tags: ["dev"],
      },
    ],
  },
  {
    id: "done",
    title: "Fait",
    cards: [],
  },
];
