"use client";

import { useDroppable } from "@dnd-kit/core";
import { Card as CardType, Column as ColumnType } from "@/app/types";
import Card from "@/app/components/Card/Card";
import styles from "./Column.module.css";

interface Props {
  column: ColumnType;
  onCardClick: (card: CardType) => void;
}

export default function Column({ column, onCardClick }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div className={styles.column}>
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <span className={styles.title}>{column.title}</span>
          <span className={styles.count}>{column.cards.length}</span>
        </div>
        <button className={styles.addBtn} title="Ajouter un ticket">+</button>
      </div>
      <div ref={setNodeRef} className={`${styles.cards} ${isOver ? styles.dragOver : ""}`}>
        {column.cards.map((card) => (
          <Card key={card.id} card={card} onClick={onCardClick} />
        ))}
        {column.cards.length === 0 && (
          <div className={styles.empty}>Aucun ticket</div>
        )}
      </div>
    </div>
  );
}
