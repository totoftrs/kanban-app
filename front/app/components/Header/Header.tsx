"use client";

import styles from "./Header.module.css";

interface Props {
  search: string;
  onSearch: (value: string) => void;
  onNewCard: () => void;
}

export default function Header({ search, onSearch, onNewCard }: Props) {
  return (
    <header className={styles.header}>
      <span className={styles.brand}>Focus</span>
      <input
        type="search"
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        className={styles.search}
      />
      <button className={styles.newBtn} onClick={onNewCard}>
        + Nouveau ticket
      </button>
    </header>
  );
}
