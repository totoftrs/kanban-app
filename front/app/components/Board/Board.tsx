"use client";

import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { Card } from "@/app/types";
import { useColumns } from "@/app/hooks/useColumns";
import { filterColumns } from "@/app/lib/filter";
import ColumnComponent from "@/app/components/Column/Column";
import CardComponent from "@/app/components/Card/Card";
import Header from "@/app/components/Header/Header";
import Modal from "@/app/components/Modal/Modal";
import CardForm from "@/app/components/CardForm/CardForm";
import CardDetail from "@/app/components/CardDetail/CardDetail";
import styles from "./Board.module.css";
import { ColumnId } from "@/app/types";

export default function Board() {
  const { columns, addCard, updateCard, deleteCard, moveCard } = useColumns();
  const [search, setSearch] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [activeCard, setActiveCard] = useState<Card | null>(null);

  const filteredColumns = filterColumns(columns, search);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 5 } })
  );

  function handleDragStart(event: DragStartEvent) {
    const card = columns.flatMap((c) => c.cards).find((c) => c.id === event.active.id);
    setActiveCard(card ?? null);
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveCard(null);
    if (!over) return;
    moveCard(active.id as string, over.id as ColumnId);
  }

  function closeDetailModal() {
    setSelectedCard(null);
    setIsEditing(false);
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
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

      <DragOverlay>
        {activeCard && <CardComponent card={activeCard} onClick={() => {}} />}
      </DragOverlay>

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
                velocity: selectedCard.velocity,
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
              onDelete={() => { deleteCard(selectedCard.id); closeDetailModal(); }}
            />
          )}
        </Modal>
      )}
    </DndContext>
  );
}
