"use client";

import { useDraggable } from "@dnd-kit/core";
import { Card as CardType } from "@/app/types";
import { PRIORITIES } from "@/app/constants/board";
import styles from "./Card.module.css";

interface Props {
  card: CardType;
  onClick: (card: CardType) => void;
}

const priorityLabel = Object.fromEntries(PRIORITIES.map((p) => [p.value, p.label]));

export default function Card({ card, onClick }: Props) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id: card.id });

  return (
    <div
      ref={setNodeRef}
      className={`${styles.card} ${isDragging ? styles.dragging : ""}`}
      onClick={() => onClick(card)}
      {...listeners}
      {...attributes}
    >
      {card.tags && card.tags.length > 0 && (
        <div className={styles.tags}>
          {card.tags.map((tag) => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
      )}
      <p className={styles.title}>{card.title}</p>
      {card.description && (
        <p className={styles.description}>{card.description}</p>
      )}
      <div className={styles.footer}>
        <span className={`${styles.priority} ${styles[card.priority]}`}>
          {priorityLabel[card.priority]}
        </span>
        {card.velocity && (
          <span className={styles.velocity}>{card.velocity}</span>
        )}
      </div>
    </div>
  );
}
