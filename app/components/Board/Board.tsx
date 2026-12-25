"use client";

import { useState } from "react";
import { Card } from "@/app/types";
import { useColumns } from "@/app/hooks/useColumns";
import { filterColumns } from "@/app/lib/filter";
import ColumnComponent from "@/app/components/Column/Column";
import Header from "@/app/components/Header/Header";
import Modal from "@/app/components/Modal/Modal";
import CardForm from "@/app/components/CardForm/CardForm";
import CardDetail from "@/app/components/CardDetail/CardDetail";
import styles from "./Board.module.css";

export default function Board() {
  const { columns, addCard, updateCard, deleteCard } = useColumns();
  const [search, setSearch] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const filteredColumns = filterColumns(columns, search);

  function closeDetailModal() {
    setSelectedCard(null);
    setIsEditing(false);
  }

  return (
    <>
      <Header
        search={search}
        onSearch={setSearch}
        onNewCard={() => setShowCreateModal(true)}
      />
      <div className={styles.board}>
        {filteredColumns.map((column) => (
          <ColumnComponent
            key={column.id}
            column={column}
            onCardClick={setSelectedCard}
          />
        ))}
      </div>

      {showCreateModal && (
        <Modal title="Nouveau ticket" onClose={() => setShowCreateModal(false)}>
          <CardForm
            onSubmit={(values) => {
              addCard(values);
              setShowCreateModal(false);
            }}
            onCancel={() => setShowCreateModal(false)}
          />
        </Modal>
      )}

      {selectedCard && (
        <Modal
          title={isEditing ? "Modifier le ticket" : "Détail du ticket"}
          onClose={closeDetailModal}
        >
          {isEditing ? (
            <CardForm
              initialValues={{
                title: selectedCard.title,
                description: selectedCard.description ?? "",
                priority: selectedCard.priority,
                columnId: selectedCard.columnId,
                tags: selectedCard.tags?.join(", ") ?? "",
              }}
              onSubmit={(values) => {
                updateCard(selectedCard.id, values);
                closeDetailModal();
              }}
              onCancel={() => setIsEditing(false)}
            />
          ) : (
            <CardDetail
              card={selectedCard}
              onEdit={() => setIsEditing(true)}
              onDelete={() => {deleteCard(selectedCard.id), closeDetailModal()} }
            />
          )}
        </Modal>
      )}
    </>
  );
}
