"use client";

import { Card as CardType } from "@/app/types";
import { PRIORITIES } from "@/app/constants/board";
import styles from "./Card.module.css";

interface Props {
  card: CardType;
  onClick: (card: CardType) => void;
}

const priorityLabel = Object.fromEntries(PRIORITIES.map((p) => [p.value, p.label]));

export default function Card({ card, onClick }: Props) {
  return (
    <div className={styles.card} onClick={() => onClick(card)}>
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
      </div>
    </div>
  );
}
