import React from "react";
import { Plus, Search, ChevronDown, LayoutGrid } from "lucide-react";
import BoardCard from "../components/BoardCard.jsx";

export default function MyBoards({ boards, onOpenBoard, onCreateBoard }) {
  const sorted = [...boards].sort((a, b) => b.updatedAt - a.updatedAt);

  return (
    <div className="flex-1 px-8 py-6 overflow-y-auto">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">My Boards</h1>
          <p className="text-slate-500 text-sm mt-1">All your tactical boards in one place.</p>
        </div>
        <button
          onClick={onCreateBoard}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-emerald-500 text-emerald-950 hover:bg-emerald-400 transition-colors"
        >
          <Plus size={16} />
          Create New Board
        </button>
      </div>

      {/* Search/filter row - visual only for the MVP demo, not wired up yet */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-800 bg-[#0F172A] text-slate-500">
          <Search size={16} />
          <span className="text-sm">Search boards...</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-800 bg-[#0F172A] text-sm text-slate-300">
          All Boards
          <ChevronDown size={14} />
        </div>
        <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-800 bg-[#0F172A] text-sm text-slate-300">
          Newest First
          <ChevronDown size={14} />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {sorted.map((b) => (
          <BoardCard key={b.id} board={b} onOpen={onOpenBoard} />
        ))}
        <button
          onClick={onCreateBoard}
          className="rounded-xl border-2 border-dashed border-slate-800 hover:border-slate-700 flex flex-col items-center justify-center gap-2 aspect-square transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
            <LayoutGrid size={18} className="text-slate-500" />
          </div>
          <span className="text-sm font-medium text-emerald-400">Create New Board</span>
        </button>
      </div>
    </div>
  );
}
