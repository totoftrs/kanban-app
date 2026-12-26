"use client";

import { useState } from "react";
import { ColumnId, Priority } from "@/app/types";
import { COLUMNS, PRIORITIES } from "@/app/constants/board";
import styles from "./CardForm.module.css";

const VELOCITIES = [1, 2, 3, 4, 5];

interface FormValues {
  title: string;
  description: string;
  priority: Priority;
  velocity?: number;
  columnId: ColumnId;
  tags: string;
}

interface Props {
  onSubmit: (values: FormValues) => void;
  onCancel: () => void;
  initialValues?: FormValues;
}

export default function CardForm({ onSubmit, onCancel, initialValues }: Props) {
  const [values, setValues] = useState<FormValues>(
    initialValues ?? {
      title: "",
      description: "",
      priority: "medium",
      velocity: undefined,
      columnId: "today",
      tags: "",
    }
  );

  const set = (field: keyof FormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setValues((v) => ({ ...v, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!values.title.trim()) return;
    onSubmit(values);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label className={styles.label}>Titre *</label>
        <input
          className={styles.input}
          type="text"
          placeholder="Nom du ticket"
          value={values.title}
          onChange={set("title")}
          autoFocus
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Description</label>
        <textarea
          className={styles.textarea}
          placeholder="Détails optionnels..."
          value={values.description}
          onChange={set("description")}
          rows={3}
        />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Priorité</label>
          <select className={styles.select} value={values.priority} onChange={set("priority")}>
            {PRIORITIES.map((p) => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Colonne</label>
          <select className={styles.select} value={values.columnId} onChange={set("columnId")}>
            {COLUMNS.map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Vélocité</label>
        <div className={styles.velocityPicker}>
          {VELOCITIES.map((v) => (
            <button
              key={v}
              type="button"
              className={`${styles.velocityBtn} ${values.velocity === v ? styles.velocityBtnActive : ""}`}
              onClick={() => setValues((prev) => ({ ...prev, velocity: prev.velocity === v ? undefined : v }))}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Tags <span className={styles.hint}>(séparés par des virgules)</span></label>
        <input
          className={styles.input}
          type="text"
          placeholder="ex: dev, design, urgent"
          value={values.tags}
          onChange={set("tags")}
        />
      </div>

      <div className={styles.actions}>
        <button type="button" className={styles.cancelBtn} onClick={onCancel}>
          Annuler
        </button>
        <button type="submit" className={styles.submitBtn} disabled={!values.title.trim()}>
          {initialValues ? "Sauvegarder" : "Créer le ticket"}
        </button>
      </div>
    </form>
  );
}
