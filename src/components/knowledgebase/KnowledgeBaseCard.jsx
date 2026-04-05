// src/components/knowledgebase/KnowledgeBaseCard.jsx
import React from "react";

const KnowledgeBaseCard = ({ title, description, createdOn }) => {
  return (
    <div className="kb-card">
      {/* Card Header */}
      <div className="kb-card-header">
        <h3 className="kb-card-title">{title}</h3>
        <button className="kb-card-menu-btn" aria-label="Card options">
          <i className="bi bi-three-dots-vertical" />
        </button>
      </div>

      {/* Description */}
      <p className="kb-card-description">{description}</p>

      {/* Footer with date */}
      <div className="kb-card-footer">
        Created On: <span>{createdOn}</span>
      </div>
    </div>
  );
};

export default KnowledgeBaseCard;
