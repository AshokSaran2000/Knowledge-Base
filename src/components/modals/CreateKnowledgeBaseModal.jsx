// src/components/modals/CreateKnowledgeBaseModal.jsx
import React, { useState } from "react";
import { VECTOR_STORE_OPTIONS, LLM_EMBEDDING_OPTIONS } from "../../data/mockData";

const INITIAL_FORM = {
  name: "",
  description: "",
  vectorStore: VECTOR_STORE_OPTIONS[0],
  llmEmbeddingModel: LLM_EMBEDDING_OPTIONS[0],
};

const CreateKnowledgeBaseModal = ({ isOpen, onClose, onCreate }) => {
  const [form, setForm] = useState(INITIAL_FORM);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (!form.name.trim()) {
      alert("Name is required.");
      return;
    }
    onCreate?.(form);
    setForm(INITIAL_FORM);
    onClose();
  };

  const handleOverlayClick = (e) => {
    // Close if clicking the dark overlay (not the panel itself)
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" onClick={handleOverlayClick}>
      <div className="modal-panel">
        {/* Header */}
        <div className="modal-header">
          <div>
            <h2 className="modal-title">Create New Knowledge Base</h2>
            <p className="modal-subtitle">
              Best for quick answers from documents, websites and text files.
            </p>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <i className="bi bi-x-lg" />
          </button>
        </div>

        {/* Form Fields */}
        <div>
          <label className="form-label-custom" htmlFor="kb-name">
            Name (Cannot be edited later)<span className="required">*</span>
          </label>
          <input
            id="kb-name"
            className="form-input-custom"
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            autoFocus
          />
        </div>

        <div>
          <label className="form-label-custom" htmlFor="kb-description">
            Description
          </label>
          <textarea
            id="kb-description"
            className="form-input-custom"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="form-label-custom" htmlFor="kb-vector-store">
            Vector Store<span className="required">*</span>
          </label>
          <select
            id="kb-vector-store"
            className="form-select-custom"
            name="vectorStore"
            value={form.vectorStore}
            onChange={handleChange}
          >
            {VECTOR_STORE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="form-label-custom" htmlFor="kb-llm-model">
            LLM Embedding Model<span className="required">*</span>
          </label>
          <select
            id="kb-llm-model"
            className="form-select-custom"
            name="llmEmbeddingModel"
            value={form.llmEmbeddingModel}
            onChange={handleChange}
          >
            {LLM_EMBEDDING_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <button className="btn-modal-create" onClick={handleSubmit}>
            Create
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateKnowledgeBaseModal;
