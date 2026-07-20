import React, { useRef, useState } from "react";
import { ChevronLeft } from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function ExportPage({ board, onBack, onLogExport }) {
  const [includePng, setIncludePng] = useState(true);
  const [includePdf, setIncludePdf] = useState(true);
  const [exporting, setExporting] = useState(false);
  const captureRef = useRef(null);

  const handleExport = async () => {
    setExporting(true);
    try {
      const canvas = await html2canvas(captureRef.current, {
        backgroundColor: "#0F172A",
        scale: 2,
      });

      if (includePng) {
        const link = document.createElement("a");
        link.download = `${board.title}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
        onLogExport(board.title, "PNG");
      }

      if (includePdf) {
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "px",
          format: [canvas.width, canvas.height],
        });
        pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
        pdf.save(`${board.title}.pdf`);
        onLogExport(board.title, "PDF");
      }
    } catch (err) {
      console.error("Export failed:", err);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="flex-1 flex overflow-hidden">
      <div className="w-80 shrink-0 border-r border-slate-800 px-6 py-6 flex flex-col gap-5" style={{ backgroundColor: "#0F172A" }}>
        <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-slate-100 transition-colors text-sm">
          <ChevronLeft size={18} />
          Back to board
        </button>
        <h1 className="text-xl font-bold">Export Match Plan</h1>
        <p className="text-sm text-slate-500">Choose a format to download this board.</p>

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={includePng} onChange={(e) => setIncludePng(e.target.checked)} className="accent-emerald-500" />
          PNG image
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={includePdf} onChange={(e) => setIncludePdf(e.target.checked)} className="accent-emerald-500" />
          PDF document
        </label>

        <button
          onClick={handleExport}
          disabled={exporting || (!includePng && !includePdf)}
          className="mt-auto px-4 py-2.5 rounded-xl text-sm font-semibold bg-emerald-500 text-emerald-950 hover:bg-emerald-400 disabled:opacity-40 transition-colors"
        >
          {exporting ? "Exporting…" : "Export"}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto flex items-center justify-center py-8">
        <div ref={captureRef} className="w-[420px] rounded-2xl p-6" style={{ backgroundColor: "#0F172A" }}>
          <h2 className="text-lg font-bold">{board.title}</h2>
          <p className="text-xs text-slate-500 mt-0.5">Formation: {board.formation}</p>

          <div
            className="relative w-full aspect-[2/3] rounded-xl overflow-hidden mt-4"
            style={{ background: "linear-gradient(180deg, #10462b 0%, #0c3a23 50%, #10462b 100%)" }}
          >
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 150" preserveAspectRatio="none">
              <g stroke="rgba(255,255,255,0.35)" strokeWidth="0.5" fill="none">
                <rect x="3" y="3" width="94" height="144" />
                <line x1="3" y1="75" x2="97" y2="75" />
                <circle cx="50" cy="75" r="12" />
              </g>
            </svg>
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 150" preserveAspectRatio="none">
              {board.arrows.map((a, i) => (
                <line key={i} x1={a.x1} y1={(a.y1 / 100) * 150} x2={a.x2} y2={(a.y2 / 100) * 150} stroke="#38bdf8" strokeWidth="0.8" />
              ))}
            </svg>
            {board.players.map((p) => (
              <div
                key={p.id}
                className="absolute w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-bold -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${p.x}%`, top: `${p.y}%`, backgroundColor: p.gk ? "#facc15" : "#22C55E", color: "#052e16" }}
              >
                {p.label}
              </div>
            ))}
          </div>

          {board.notes && (
            <div className="mt-4">
              <h3 className="text-xs font-semibold text-slate-400 mb-1">Coach Notes</h3>
              <p className="text-sm text-slate-300 whitespace-pre-wrap">{board.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
