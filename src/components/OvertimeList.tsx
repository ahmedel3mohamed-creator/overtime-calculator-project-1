import { Trash2, Calendar, Clock, Tag } from "lucide-react";
import { OvertimeRecord } from "../types";
import { formatCurrency } from "../utils/calculations";
import { motion, AnimatePresence } from "motion/react";

interface OvertimeListProps {
  records: OvertimeRecord[];
  onDeleteRecord: (id: string) => void;
}

export default function OvertimeList({ records, onDeleteRecord }: OvertimeListProps) {
  if (records.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-4 text-center">
        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <Clock className="text-gray-300 w-8 h-8" />
        </div>
        <p className="text-gray-400 font-medium">لا توجد سجلات حالياً</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 mb-4">
      <h2 className="text-lg font-bold text-gray-800 px-1">سجل الساعات</h2>
      <AnimatePresence mode="popLayout">
        {records.map((record) => (
          <motion.div
            key={record.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center justify-between group"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                  {record.day}
                </span>
                <span className="text-[10px] text-gray-400 flex items-center gap-1">
                  <Calendar size={10} />
                  {record.date}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-gray-800 flex items-center gap-1">
                    <Clock size={14} className="text-gray-400" />
                    {record.hours} ساعة
                  </span>
                  <span className="text-[10px] text-gray-500 flex items-center gap-1">
                    <Tag size={10} className="text-gray-400" />
                    {record.type}
                  </span>
                </div>
                <div className="h-8 w-[1px] bg-gray-100"></div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-emerald-600">
                    {formatCurrency(record.amount)}
                  </span>
                  <span className="text-[10px] text-gray-400">المبلغ المستحق</span>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => onDeleteRecord(record.id)}
              className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all relative z-10 cursor-pointer"
            >
              <Trash2 size={18} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
