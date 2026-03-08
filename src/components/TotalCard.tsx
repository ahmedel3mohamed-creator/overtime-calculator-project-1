import { formatCurrency } from "../utils/calculations";
import { Download, FileSpreadsheet, Trash2, Archive } from "lucide-react";

interface TotalCardProps {
  totalAmount: number;
  onClearAll: () => void;
  onExportPDF: () => void;
  onExportExcel: () => void;
  onExportProject: () => void;
}

export default function TotalCard({ 
  totalAmount, 
  onClearAll, 
  onExportPDF, 
  onExportExcel,
  onExportProject
}: TotalCardProps) {
  return (
    <div className="bg-indigo-900 rounded-3xl p-6 shadow-xl text-white mb-6 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full"></div>
      <div className="absolute -left-8 -bottom-8 w-32 h-32 bg-white/5 rounded-full"></div>

      <div className="relative z-10">
        <h2 className="text-indigo-200 text-sm font-medium mb-1">اجمالي الساعات الاضافية</h2>
        <div className="text-3xl font-bold mb-6">{formatCurrency(totalAmount)}</div>

        <div className="grid grid-cols-4 gap-2">
          <button
            onClick={onExportPDF}
            className="flex flex-col items-center justify-center gap-1 bg-white/10 hover:bg-white/20 p-3 rounded-2xl transition-all"
          >
            <Download size={20} />
            <span className="text-[10px]">PDF</span>
          </button>
          <button
            onClick={onExportExcel}
            className="flex flex-col items-center justify-center gap-1 bg-white/10 hover:bg-white/20 p-3 rounded-2xl transition-all"
          >
            <FileSpreadsheet size={20} />
            <span className="text-[10px]">Excel</span>
          </button>
          <button
            onClick={onExportProject}
            className="flex flex-col items-center justify-center gap-1 bg-indigo-500/30 hover:bg-indigo-500/50 p-3 rounded-2xl transition-all text-indigo-100 border border-indigo-400/30"
          >
            <Archive size={20} />
            <span className="text-[10px]">مشروع ZIP</span>
          </button>
          <button
            onClick={onClearAll}
            className="flex flex-col items-center justify-center gap-1 bg-red-500/20 hover:bg-red-500/40 p-3 rounded-2xl transition-all text-red-200"
          >
            <Trash2 size={20} />
            <span className="text-[10px]">مسح</span>
          </button>
        </div>
      </div>
    </div>
  );
}
