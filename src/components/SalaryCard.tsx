import { Edit2, Save } from "lucide-react";
import { useState } from "react";
import { calculateHourlyRate, formatCurrency } from "../utils/calculations";

interface SalaryCardProps {
  salary: number;
  onSalaryChange: (newSalary: number) => void;
}

export default function SalaryCard({ salary, onSalaryChange }: SalaryCardProps) {
  const [isEditing, setIsEditing] = useState(salary === 0);
  const [tempSalary, setTempSalary] = useState(salary.toString());

  const handleSave = () => {
    const val = parseFloat(tempSalary);
    if (!isNaN(val) && val >= 0) {
      onSalaryChange(val);
      setIsEditing(false);
    }
  };

  const hourlyRate = calculateHourlyRate(salary);

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-gray-800">الراتب الاساسي</h2>
        <button
          onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
          className="p-2 hover:bg-gray-50 rounded-full transition-colors text-indigo-600"
        >
          {isEditing ? <Save size={20} /> : <Edit2 size={20} />}
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm text-gray-500 mb-1">الراتب الشهري</label>
          {isEditing ? (
            <div className="relative">
              <input
                type="number"
                value={tempSalary}
                onChange={(e) => setTempSalary(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-lg font-bold text-indigo-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                placeholder="12000"
                autoFocus
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">جنيه</span>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-xl px-4 py-3 text-lg font-bold text-indigo-900">
              {formatCurrency(salary)}
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm text-gray-500 mb-1">قيمة الساعة الواحدة</label>
          <div className="bg-indigo-50/50 rounded-xl px-4 py-3 text-lg font-bold text-indigo-700 border border-indigo-100">
            {formatCurrency(hourlyRate)}
          </div>
        </div>
      </div>
    </div>
  );
}
