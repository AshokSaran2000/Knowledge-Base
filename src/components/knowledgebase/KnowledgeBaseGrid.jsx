// src/components/knowledgebase/KnowledgeBaseGrid.jsx
import React from "react";
import KnowledgeBaseCard from "./KnowledgeBaseCard";

const KnowledgeBaseGrid = ({ cards }) => {
  if (!cards || cards.length === 0) {
    return (
      <div className="empty-state">
        <i className="bi bi-file-earmark-text empty-state-icon" />
        <p className="empty-state-text">No Knowledge Bases Found</p>
      </div>
    );
  }

  return (
    <div className="kb-grid">
      {cards.map((card) => (
        <KnowledgeBaseCard
          key={card.id}
          title={card.title}
          description={card.description}
          createdOn={card.createdOn}
        />
      ))}
    </div>
  );
};

export default KnowledgeBaseGrid;
