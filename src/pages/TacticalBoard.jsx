import React, { useState, useRef, useCallback, useEffect } from "react";
import {
  ChevronLeft,
  ChevronDown,
  Undo2,
  Redo2,
  Play,
  PenLine,
  Trash2,
  Save,
  Download,
} from "lucide-react";
import { FORMATIONS, clonePlayers } from "../data/formations.js";

export default function TacticalBoard({ board, onBack, onUpdateBoard, onExport }) {
  const [title, setTitle] = useState(board.title);
  const [formation, setFormation] = useState(board.formation);
  const [players, setPlayers] = useState(clonePlayers(board.players));
  const [arrows, setArrows] = useState(board.arrows.map((a) => ({ ...a })));
  const [notes, setNotes] = useState(board.notes);
  const [history, setHistory] = useState([{ players: clonePlayers(board.players), arrows: board.arrows.map((a) => ({ ...a })) }]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [formationOpen, setFormationOpen] = useState(false);
  const [drawMode, setDrawMode] = useState(false);
  const [pendingStart, setPendingStart] = useState(null);
  const [draggingId, setDraggingId] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [saved, setSaved] = useState(true);
  const pitchRef = useRef(null);
  const draggedRef = useRef(false);

  const pushHistory = useCallback((nextPlayers, nextArrows) => {
    setHistory((h) => {
      const trimmed = h.slice(0, historyIndex + 1);
      const snapshot = { players: clonePlayers(nextPlayers), arrows: nextArrows.map((a) => ({ ...a })) };
      const updated = [...trimmed, snapshot];
      setHistoryIndex(updated.length - 1);
      return updated;
    });
    setSaved(false);
  }, [historyIndex]);

  const applyFormation = (key) => {
    const preset = clonePlayers(FORMATIONS[key]);
    setFormation(key);
    setPlayers(preset);
    setArrows([]);
    setFormationOpen(false);
    pushHistory(preset, []);
  };

  const getRelativePoint = (e) => {
    const rect = pitchRef.current.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    return { x, y };
  };

  const handlePitchClick = (e) => {
    if (!drawMode || draggedRef.current) return;
    const point = getRelativePoint(e);
    if (!pendingStart) {
      setPendingStart(point);
    } else {
      const newArrows = [...arrows, { x1: pendingStart.x, y1: pendingStart.y, x2: point.x, y2: point.y }];
      setArrows(newArrows);
      setPendingStart(null);
      pushHistory(players, newArrows);
    }
  };

  const handlePlayerPointerDown = (id) => (e) => {
    e.stopPropagation();
    draggedRef.current = false;
    setDraggingId(id);
  };

  const handlePitchPointerMove = (e) => {
    if (!draggingId) return;
    draggedRef.current = true;
    const point = getRelativePoint(e);
    setPlayers((prev) => prev.map((p) => (p.id === draggingId ? { ...p, x: point.x, y: point.y } : p)));
  };

  const handlePitchPointerUp = () => {
    if (draggingId) {
      setDraggingId(null);
      setPlayers((prev) => {
        pushHistory(prev, arrows);
        return prev;
      });
    }
  };

  const undo = () => {
    if (historyIndex === 0) return;
    const idx = historyIndex - 1;
    setHistoryIndex(idx);
    setPlayers(clonePlayers(history[idx].players));
    setArrows(history[idx].arrows.map((a) => ({ ...a })));
    setSaved(false);
  };

  const redo = () => {
    if (historyIndex >= history.length - 1) return;
    const idx = historyIndex + 1;
    setHistoryIndex(idx);
    setPlayers(clonePlayers(history[idx].players));
    setArrows(history[idx].arrows.map((a) => ({ ...a })));
    setSaved(false);
  };

  const clearArrows = () => {
    setArrows([]);
    setPendingStart(null);
    pushHistory(players, []);
  };

  const runAnimation = () => {
    if (animating) return;
    setAnimating(true);
    window.setTimeout(() => setAnimating(false), 2600);
  };

  const handleSave = () => {
    onUpdateBoard(board.id, { title, formation, players, arrows, notes });
    setSaved(true);
  };

  useEffect(() => {
    const up = () => handlePitchPointerUp();
    window.addEventListener("pointerup", up);
    return () => window.removeEventListener("pointerup", up);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draggingId, arrows]);

  return (
    <div className="flex-1 flex flex-col overflow-hidden" style={{ backgroundColor: "#0F172A" }}>
      <style>{`
        @keyframes ballrun {
          0% { offset-distance: 0%; opacity: 0; }
          8% { opacity: 1; }
          92% { opacity: 1; }
          100% { offset-distance: 100%; opacity: 0; }
        }
        .ball-anim {
          offset-path: path('M 50 88 C 30 65, 70 45, 40 25 S 55 8, 55 8');
          animation: ballrun 2.4s ease-in-out 1;
        }
      `}</style>

      <div className="border-b border-slate-800 px-4 py-3 flex items-center gap-3">
        <button onClick={onBack} className="text-slate-400 hover:text-slate-100 transition-colors" aria-label="Back">
          <ChevronLeft size={22} />
        </button>
        <input
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setSaved(false);
          }}
          className="text-base font-semibold tracking-tight bg-transparent focus:outline-none focus:border-b focus:border-emerald-500"
        />
        {!saved && <span className="text-[11px] text-amber-400 ml-2">Unsaved changes</span>}
      </div>

      <div className="px-4 py-2.5 flex items-center gap-2 border-b border-slate-800" style={{ backgroundColor: "#1E293B" }}>
        <div className="relative">
          <button
            onClick={() => setFormationOpen((o) => !o)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-slate-800 hover:bg-slate-700 transition-colors"
          >
            {formation}
            <ChevronDown size={14} className={`transition-transform ${formationOpen ? "rotate-180" : ""}`} />
          </button>
          {formationOpen && (
            <div className="absolute top-full mt-1 left-0 z-20 w-32 rounded-lg overflow-hidden border border-slate-700 shadow-xl bg-[#1E293B]">
              {Object.keys(FORMATIONS).map((key) => (
                <button
                  key={key}
                  onClick={() => applyFormation(key)}
                  className={`block w-full text-left px-3 py-2 text-sm hover:bg-slate-700 transition-colors ${
                    key === formation ? "text-emerald-400" : "text-slate-200"
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 ml-1">
          <button onClick={undo} disabled={historyIndex === 0} className="p-1.5 rounded-lg hover:bg-slate-800 disabled:opacity-30 transition-colors" aria-label="Undo">
            <Undo2 size={17} />
          </button>
          <button onClick={redo} disabled={historyIndex >= history.length - 1} className="p-1.5 rounded-lg hover:bg-slate-800 disabled:opacity-30 transition-colors" aria-label="Redo">
            <Redo2 size={17} />
          </button>
        </div>

        <button
          onClick={runAnimation}
          disabled={animating}
          className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
          style={{ backgroundColor: animating ? "#166534" : "#22C55E", color: "#052e16" }}
        >
          <Play size={14} fill="#052e16" />
          {animating ? "Playing…" : "Animate"}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5 flex flex-col items-center gap-4">
        <div
          ref={pitchRef}
          onClick={handlePitchClick}
          onPointerMove={handlePitchPointerMove}
          className="relative w-full max-w-md aspect-[2/3] rounded-2xl overflow-hidden select-none"
          style={{
            background: "linear-gradient(180deg, #10462b 0%, #0c3a23 50%, #10462b 100%)",
            cursor: drawMode ? "crosshair" : "default",
            boxShadow: "0 0 0 1px rgba(148,163,184,0.15), 0 20px 40px -20px rgba(0,0,0,0.6)",
          }}
        >
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 150" preserveAspectRatio="none">
            <g stroke="rgba(255,255,255,0.35)" strokeWidth="0.5" fill="none">
              <rect x="3" y="3" width="94" height="144" />
              <line x1="3" y1="75" x2="97" y2="75" />
              <circle cx="50" cy="75" r="12" />
              <rect x="22" y="3" width="56" height="18" />
              <rect x="22" y="129" width="56" height="18" />
              <rect x="36" y="3" width="28" height="7" />
              <rect x="36" y="140" width="28" height="7" />
            </g>
          </svg>

          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 150" preserveAspectRatio="none">
            <defs>
              <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#38bdf8" />
              </marker>
            </defs>
            {arrows.map((a, i) => (
              <line key={i} x1={a.x1} y1={(a.y1 / 100) * 150} x2={a.x2} y2={(a.y2 / 100) * 150} stroke="#38bdf8" strokeWidth="0.8" markerEnd="url(#arrowhead)" />
            ))}
            {pendingStart && <circle cx={pendingStart.x} cy={(pendingStart.y / 100) * 150} r="1.2" fill="#38bdf8" />}
          </svg>

          {animating && (
            <div className="ball-anim absolute w-3 h-3 rounded-full" style={{ backgroundColor: "#facc15", boxShadow: "0 0 8px rgba(250,204,21,0.8)", left: 0, top: 0 }} />
          )}

          {players.map((p) => (
            <div
              key={p.id}
              onPointerDown={handlePlayerPointerDown(p.id)}
              className="absolute flex flex-col items-center -translate-x-1/2 -translate-y-1/2 touch-none"
              style={{ left: `${p.x}%`, top: `${p.y}%`, cursor: drawMode ? "crosshair" : "grab" }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold shadow-lg"
                style={{ backgroundColor: p.gk ? "#facc15" : "#22C55E", color: "#052e16", boxShadow: draggingId === p.id ? "0 0 0 3px rgba(56,189,248,0.5)" : "none" }}
              >
                {p.label}
              </div>
            </div>
          ))}

          {drawMode && (
            <div className="absolute bottom-2 left-2 right-2 text-center text-[11px] text-sky-300/80 bg-slate-950/50 rounded-md py-1">
              {pendingStart ? "Tap the end point" : "Tap a start point to draw"}
            </div>
          )}
        </div>

        <div className="w-full max-w-md">
          <label className="text-xs font-medium text-slate-400">Coach Notes</label>
          <textarea
            value={notes}
            onChange={(e) => {
              setNotes(e.target.value);
              setSaved(false);
            }}
            rows={3}
            placeholder="Press high. Switch play. Stay disciplined."
            className="mt-1 w-full rounded-lg border border-slate-800 bg-[#1E293B] px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-600"
          />
        </div>
      </div>

      <div className="border-t border-slate-800 px-4 py-3 flex items-center gap-2" style={{ backgroundColor: "#1E293B" }}>
        <button
          onClick={() => {
            setDrawMode((d) => !d);
            setPendingStart(null);
          }}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
          style={{ backgroundColor: drawMode ? "#38bdf8" : "#334155", color: drawMode ? "#0c4a6e" : "#e2e8f0" }}
        >
          <PenLine size={15} />
          Draw
        </button>
        {arrows.length > 0 && (
          <button onClick={clearArrows} className="p-2 rounded-lg bg-slate-800 hover:bg-red-900/40 text-red-400 transition-colors" aria-label="Clear drawings">
            <Trash2 size={15} />
          </button>
        )}

        <div className="ml-auto flex items-center gap-2">
          <button onClick={handleSave} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-slate-800 hover:bg-slate-700 transition-colors">
            <Save size={15} />
            Save
          </button>
          <button
            onClick={() => {
              handleSave();
              onExport(board.id);
            }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
            style={{ backgroundColor: "#22C55E", color: "#052e16" }}
          >
            <Download size={15} />
            Export
          </button>
        </div>
      </div>
    </div>
  );
}
