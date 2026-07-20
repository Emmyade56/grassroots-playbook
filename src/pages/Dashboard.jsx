import React from "react";
import { Plus, FileText, Download } from "lucide-react";
import BoardCard from "../components/BoardCard.jsx";

function timeAgo(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${Math.max(mins, 1)}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function Dashboard({ boards, exportsLog, onOpenBoard, onCreateBoard, onNavigate }) {
  const recent = [...boards].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 4);
  const recentExports = exportsLog.slice(0, 3);

  return (
    <div className="flex-1 px-8 py-6 overflow-y-auto">
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-slate-400 text-sm">Welcome back,</p>
          <h1 className="text-2xl font-bold mt-0.5">Coach Blaze 👋</h1>
          <p className="text-slate-500 text-sm mt-1">Create, organize and share your tactical plans.</p>
        </div>
        <button
          onClick={onCreateBoard}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-emerald-500 text-emerald-950 hover:bg-emerald-400 transition-colors"
        >
          <Plus size={16} />
          Create New Board
        </button>
      </div>

      <section className="rounded-2xl p-5 border border-slate-800 bg-[#141E30] mb-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Recent Boards</h2>
          <button onClick={() => onNavigate("boards")} className="text-sm font-medium text-emerald-400">
            View all
          </button>
        </div>
        {recent.length === 0 ? (
          <p className="text-sm text-slate-500">No boards yet — create your first one above.</p>
        ) : (
          <div className="grid grid-cols-4 gap-4">
            {recent.map((b) => (
              <BoardCard key={b.id} board={b} onOpen={onOpenBoard} />
            ))}
          </div>
        )}
      </section>

      <section className="rounded-2xl p-5 border border-slate-800 bg-[#141E30]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Recent Exports</h2>
          <button onClick={() => onNavigate("exports")} className="text-sm font-medium text-emerald-400">
            View all
          </button>
        </div>
        {recentExports.length === 0 ? (
          <p className="text-sm text-slate-500">Nothing exported yet.</p>
        ) : (
          <div className="space-y-1">
            {recentExports.map((e) => (
              <div key={e.id} className="flex items-center gap-3 py-2.5 border-b border-slate-800/60 last:border-0">
                <FileText size={16} className={e.format === "PDF" ? "text-red-400" : "text-emerald-400"} />
                <div className="flex-1">
                  <div className="text-sm text-slate-200">{e.boardTitle}.{e.format.toLowerCase()}</div>
                  <div className="text-[11px] text-slate-500">Board: {e.boardTitle}</div>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">{e.format}</span>
                <span className="text-[12px] text-slate-500">{timeAgo(e.at)}</span>
                <Download size={15} className="text-emerald-400" />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
