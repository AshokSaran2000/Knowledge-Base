// src/pages/KnowledgeBasePage.jsx
import React, { useState, useMemo } from "react";
import KnowledgeBaseGrid from "../components/knowledgebase/KnowledgeBaseGrid";
import Pagination from "../components/ui/Pagination";
import CreateKnowledgeBaseModal from "../components/modals/CreateKnowledgeBaseModal";
import useModal from "../hooks/useModal";
import { KNOWLEDGE_BASE_CARDS } from "../data/mockData";

const KnowledgeBasePage = () => {
  // --- State ---
  const [cards, setCards]             = useState(KNOWLEDGE_BASE_CARDS);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const { isOpen, openModal, closeModal } = useModal();

  // --- Derived ---
  const filteredCards = useMemo(() => {
    if (!searchQuery.trim()) return cards;
    const q = searchQuery.toLowerCase();
    return cards.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }, [cards, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredCards.length / rowsPerPage));

  const paginatedCards = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredCards.slice(start, start + rowsPerPage);
  }, [filteredCards, currentPage, rowsPerPage]);

  // --- Handlers ---
  const handleCreate = (formData) => {
    const newCard = {
      id: Date.now(),
      title: formData.name,
      description: formData.description || "No description provided.",
      createdOn: new Date().toLocaleDateString("en-GB"),
    };
    setCards((prev) => [newCard, ...prev]);
    setCurrentPage(1);
  };

  const handleRowsPerPageChange = (n) => {
    setRowsPerPage(n);
    setCurrentPage(1);
  };

  return (
    <>
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">Knowledge Base</h1>
        <div className="page-header-actions">
          {/* Search */}
          <div className="search-box">
            <i className="bi bi-search" style={{ color: "#9CA3AF", fontSize: 14 }} />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Search knowledge bases"
            />
          </div>

          {/* Create New Button — the only interactive button */}
          <button className="btn-create-new" onClick={openModal}>
            <i className="bi bi-plus" />
            Create New
          </button>
        </div>
      </div>

      {/* Card Grid */}
      <KnowledgeBaseGrid cards={paginatedCards} />

      {/* Pagination Footer */}
      <Pagination
        totalRows={filteredCards.length}
        rowsPerPage={rowsPerPage}
        currentPage={currentPage}
        totalPages={totalPages}
        onRowsPerPageChange={handleRowsPerPageChange}
        onFirst={() => setCurrentPage(1)}
        onPrev={() => setCurrentPage((p) => Math.max(1, p - 1))}
        onNext={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
        onLast={() => setCurrentPage(totalPages)}
      />

      {/* Modal */}
      <CreateKnowledgeBaseModal
        isOpen={isOpen}
        onClose={closeModal}
        onCreate={handleCreate}
      />
    </>
  );
};

export default KnowledgeBasePage;
