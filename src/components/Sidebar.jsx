import React from "react";
import { Home, LayoutGrid, FileText } from "lucide-react";

const NAV_ITEMS = [
  { key: "dashboard", icon: Home, label: "Dashboard" },
  { key: "boards", icon: LayoutGrid, label: "My Boards" },
  { key: "exports", icon: FileText, label: "Exports" },
];

export default function Sidebar({ current, onNavigate }) {
  return (
    <aside className="w-60 shrink-0 border-r border-slate-800 flex flex-col bg-[#0F172A]">
      <div className="px-5 py-6 border-b border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-emerald-950 shrink-0">
          <LayoutGrid size={20} className="text-emerald-400" />
        </div>
        <div className="leading-tight">
          <div className="text-[13px] font-bold tracking-wide text-slate-200">GRASSROOTS</div>
          <div className="text-[13px] font-bold tracking-wide text-emerald-400">PLAYBOOK</div>
          <div className="text-[10px] text-slate-500 mt-0.5">Plan. Prepare. Perform.</div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map(({ key, icon: Icon, label }) => {
          const active = current === key;
          return (
            <button
              key={key}
              onClick={() => onNavigate(key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active ? "bg-emerald-950 text-emerald-400" : "text-slate-400 hover:bg-slate-800/60"
              }`}
            >
              <Icon size={17} />
              {label}
            </button>
          );
        })}
      </nav>

      <div className="px-3 pb-5">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-800/60 transition-colors">
          <div className="w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center text-sm font-bold text-emerald-950">
            CB
          </div>
          <div className="text-left">
            <div className="text-sm font-semibold text-slate-100">Coach Blaze</div>
            <div className="text-[11px] text-slate-500">View Profile</div>
          </div>
        </button>
      </div>
    </aside>
  );
}
