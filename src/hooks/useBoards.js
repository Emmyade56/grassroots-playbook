import { useState, useEffect, useCallback } from "react";
import { FORMATIONS, clonePlayers } from "../data/formations.js";

const BOARDS_KEY = "gp_boards";
const EXPORTS_KEY = "gp_exports";

function seedBoards() {
  return [
    {
      id: "seed-1",
      title: "League Matchday 4",
      formation: "4-3-3",
      notes: "Press high. Switch play. Stay disciplined.",
      players: clonePlayers(FORMATIONS["4-3-3"]),
      arrows: [],
      updatedAt: Date.now() - 1000 * 60 * 60 * 2,
    },
    {
      id: "seed-2",
      title: "Friendly Match",
      formation: "4-4-2",
      notes: "Balanced shape, quick transitions.",
      players: clonePlayers(FORMATIONS["4-4-2"]),
      arrows: [],
      updatedAt: Date.now() - 1000 * 60 * 60 * 24,
    },
  ];
}

function readBoards() {
  try {
    const raw = localStorage.getItem(BOARDS_KEY);
    if (!raw) {
      const seeded = seedBoards();
      localStorage.setItem(BOARDS_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return JSON.parse(raw);
  } catch {
    return seedBoards();
  }
}

function readExports() {
  try {
    const raw = localStorage.getItem(EXPORTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useBoards() {
  const [boards, setBoards] = useState(readBoards);
  const [exportsLog, setExportsLog] = useState(readExports);

  useEffect(() => {
    localStorage.setItem(BOARDS_KEY, JSON.stringify(boards));
  }, [boards]);

  useEffect(() => {
    localStorage.setItem(EXPORTS_KEY, JSON.stringify(exportsLog));
  }, [exportsLog]);

  const createBoard = useCallback((formationKey = "4-3-3") => {
    const id = `board-${Date.now()}`;
    const newBoard = {
      id,
      title: "Untitled Board",
      formation: formationKey,
      notes: "",
      players: clonePlayers(FORMATIONS[formationKey]),
      arrows: [],
      updatedAt: Date.now(),
    };
    setBoards((prev) => [newBoard, ...prev]);
    return id;
  }, []);

  const updateBoard = useCallback((id, patch) => {
    setBoards((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...patch, updatedAt: Date.now() } : b))
    );
  }, []);

  const getBoard = useCallback((id) => boards.find((b) => b.id === id), [boards]);

  const logExport = useCallback((boardTitle, format) => {
    setExportsLog((prev) => [
      { id: `exp-${Date.now()}`, boardTitle, format, at: Date.now() },
      ...prev,
    ]);
  }, []);

  return { boards, createBoard, updateBoard, getBoard, exportsLog, logExport };
}
