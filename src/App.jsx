import React, { useState } from "react";
import "./App.css";

function App() {
  const [active, setActive] = useState("Home");
  const [showSidebar, setShowSidebar] = useState(true);
  const menuItems = ["Home", "Reports", "Settings"];

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="header">
        <button onClick={() => setShowSidebar(!showSidebar)}>☰</button>
        <h2>My Dashboard</h2>
      </header>

      {/* Sidebar */}
      {showSidebar && (
        <aside className="sidebar">
          {menuItems.map((item) => (
            <div
              key={item}
              className={`nav-item ${active === item ? "active" : ""}`}
              onClick={() => setActive(item)} 
            >
              {item}
            </div>
          ))}
        </aside>
      )}

      {/* Main Content */}
      <main className="main">
        <h2>{active}</h2>

        <div className="cards">
          <div className="card">Data Block 1</div>
          <div className="card">Data Block 2</div>
          <div className="card">Data Block 3</div>
        </div>
      </main>
    </div>
  );
}

export default App;