import React from "react";
import { MoreVertical, Users } from "lucide-react";

function MiniPitch({ players, arrows }) {
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <linearGradient id="pitchGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#123a25" />
          <stop offset="100%" stopColor="#0d2e1c" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="100" height="100" fill="url(#pitchGrad)" />
      <g stroke="rgba(255,255,255,0.18)" strokeWidth="1" fill="none">
        <rect x="4" y="4" width="92" height="92" />
        <line x1="4" y1="50" x2="96" y2="50" />
        <circle cx="50" cy="50" r="12" />
      </g>
      {arrows.map((a, i) => (
        <line key={i} x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2} stroke="#38bdf8" strokeWidth="1" />
      ))}
      {players.map((p) => (
        <circle
          key={p.id}
          cx={p.x}
          cy={p.y}
          r="4"
          fill={p.gk ? "#facc15" : "#22C55E"}
          stroke="#052e16"
          strokeWidth="0.6"
        />
      ))}
    </svg>
  );
}

function timeAgo(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${Math.max(mins, 1)}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function BoardCard({ board, onOpen }) {
  const playerCount = board.players.length;
  return (
    <button
      onClick={() => onOpen(board.id)}
      className="text-left rounded-xl overflow-hidden border border-slate-800 bg-[#0F172A] hover:border-slate-700 transition-colors"
    >
      <div className="relative aspect-square">
        <MiniPitch players={board.players} arrows={board.arrows} />
        <span className="absolute top-1.5 right-1.5 text-slate-300/80">
          <MoreVertical size={14} />
        </span>
      </div>
      <div className="p-2.5">
        <div className="text-sm font-semibold truncate">{board.title}</div>
        <div className="text-[11px] text-slate-500 truncate">{board.formation}</div>
        <div className="flex items-center justify-between mt-2 text-[11px] text-slate-500">
          <span>Updated {timeAgo(board.updatedAt)}</span>
          <span className="flex items-center gap-1">
            <Users size={11} />
            {playerCount}
          </span>
        </div>
      </div>
    </button>
  );
}
