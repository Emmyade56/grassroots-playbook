import React, { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import MyBoards from "./pages/MyBoards.jsx";
import TacticalBoard from "./pages/TacticalBoard.jsx";
import ExportPage from "./pages/ExportPage.jsx";
import { useBoards } from "./hooks/useBoards.js";

export default function App() {
  const { boards, createBoard, updateBoard, getBoard, exportsLog, logExport } = useBoards();
  const [view, setView] = useState("dashboard"); // dashboard | boards | board | export
  const [activeBoardId, setActiveBoardId] = useState(null);

  const handleOpenBoard = (id) => {
    setActiveBoardId(id);
    setView("board");
  };

  const handleCreateBoard = () => {
    const id = createBoard("4-3-3");
    setActiveBoardId(id);
    setView("board");
  };

  const handleNavigate = (key) => {
    if (key === "exports") {
      setView("exports");
    } else {
      setView(key);
    }
  };

  const activeBoard = activeBoardId ? getBoard(activeBoardId) : null;

  return (
    <div className="h-screen w-screen flex text-slate-100" style={{ backgroundColor: "#0B1220" }}>
      {(view === "dashboard" || view === "boards" || view === "exports") && (
        <Sidebar current={view === "exports" ? "exports" : view} onNavigate={handleNavigate} />
      )}

      {view === "dashboard" && (
        <Dashboard
          boards={boards}
          exportsLog={exportsLog}
          onOpenBoard={handleOpenBoard}
          onCreateBoard={handleCreateBoard}
          onNavigate={handleNavigate}
        />
      )}

      {view === "boards" && (
        <MyBoards boards={boards} onOpenBoard={handleOpenBoard} onCreateBoard={handleCreateBoard} />
      )}

      {view === "exports" && (
        <div className="flex-1 px-8 py-6 overflow-y-auto">
          <h1 className="text-2xl font-bold mb-4">Exports</h1>
          {exportsLog.length === 0 ? (
            <p className="text-sm text-slate-500">Nothing exported yet.</p>
          ) : (
            <div className="space-y-1">
              {exportsLog.map((e) => (
                <div key={e.id} className="flex items-center gap-3 py-2.5 border-b border-slate-800/60">
                  <span className="text-sm text-slate-200">{e.boardTitle}.{e.format.toLowerCase()}</span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 ml-auto">{e.format}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {view === "board" && activeBoard && (
        <TacticalBoard
          board={activeBoard}
          onBack={() => setView("dashboard")}
          onUpdateBoard={updateBoard}
          onExport={(id) => {
            setActiveBoardId(id);
            setView("export");
          }}
        />
      )}

      {view === "export" && activeBoard && (
        <ExportPage
          board={activeBoard}
          onBack={() => setView("board")}
          onLogExport={logExport}
        />
      )}
    </div>
  );
}
