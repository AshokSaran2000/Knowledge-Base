// src/App.jsx
import React from "react";
import TopBar from "./components/layout/TopBar";
import Sidebar from "./components/layout/Sidebar";
import KnowledgeBasePage from "./pages/KnowledgeBasePage";
import "./styles/global.css";

const App = () => {
  return (
    <div className="app-wrapper">
      {/* Top Navigation Bar */}
      <TopBar />

      <div className="app-body">
        {/* Left Sidebar */}
        <Sidebar activeItem="knowledge" />

        {/* Main Content Area */}
        <main className="main-content">
          <KnowledgeBasePage />
        </main>
      </div>
    </div>
  );
};

export default App;
