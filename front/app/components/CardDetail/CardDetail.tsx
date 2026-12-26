"use client";

import { Card } from "@/app/types";
import { COLUMNS, PRIORITIES } from "@/app/constants/board";
import styles from "./CardDetail.module.css";

interface Props {
  card: Card;
  onEdit: () => void;
  onDelete: () => void;
}

const priorityLabel = Object.fromEntries(PRIORITIES.map((p) => [p.value, p.label]));
const columnLabel = Object.fromEntries(COLUMNS.map((c) => [c.id, c.label]));

export default function CardDetail({ card, onEdit, onDelete }: Props) {
  return (
    <div className={styles.detail}>
      <p className={styles.title}>{card.title}</p>

      {card.description && (
        <div className={styles.section}>
          <span className={styles.label}>Description</span>
          <p className={styles.description}>{card.description}</p>
        </div>
      )}

      <div className={styles.row}>
        <div className={styles.section}>
          <span className={styles.label}>Priorité</span>
          <span className={`${styles.priority} ${styles[card.priority]}`}>
            {priorityLabel[card.priority]}
          </span>
        </div>

        <div className={styles.section}>
          <span className={styles.label}>Colonne</span>
          <span className={styles.value}>{columnLabel[card.columnId]}</span>
        </div>

        <div className={styles.section}>
          <span className={styles.label}>Créé le</span>
          <span className={styles.value}>{card.createdAt}</span>
        </div>

        {card.velocity && (
          <div className={styles.section}>
            <span className={styles.label}>Vélocité</span>
            <span className={styles.velocityBadge}>{card.velocity}</span>
          </div>
        )}
      </div>

      {card.tags && card.tags.length > 0 && (
        <div className={styles.section}>
          <span className={styles.label}>Tags</span>
          <div className={styles.tags}>
            {card.tags.map((tag) => (
              <span key={tag} className={styles.tag}>{tag}</span>
            ))}
          </div>
        </div>
      )}

      <div className={styles.actions}>
        <button className={styles.editBtn} onClick={onEdit}>Modifier</button>
        <button className={styles.deleteBtn} onClick={onDelete}>Supprimer</button>
      </div>
    </div>
  );
}
