import { Plus } from "lucide-react";
import React, { useState } from "react";
import { OvertimeType, OvertimeRecord } from "../types";
import { calculateRecordAmount } from "../utils/calculations";

interface OvertimeFormProps {
  hourlyRate: number;
  onAddRecord: (record: OvertimeRecord) => void;
}

const DAYS = ["السبت", "الاحد", "الاثنين", "الثلاثاء", "الاربعاء", "الخميس", "الجمعة"];
const TYPES = Object.values(OvertimeType);

export default function OvertimeForm({ hourlyRate, onAddRecord }: OvertimeFormProps) {
  const [day, setDay] = useState(DAYS[0]);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [hours, setHours] = useState("");
  const [type, setType] = useState(OvertimeType.NORMAL);

  // Special Night Details
  const [specialDay, setSpecialDay] = useState("");
  const [specialNight, setSpecialNight] = useState("");
  const [specialNormal, setSpecialNormal] = useState("");
  const [specialHoliday, setSpecialHoliday] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let amount = 0;
    let totalHours = parseFloat(hours) || 0;
    let specialDetails;

    if (type === OvertimeType.SPECIAL_NIGHT) {
      specialDetails = {
        dayHours: parseFloat(specialDay) || 0,
        nightHours: parseFloat(specialNight) || 0,
        normalHours: parseFloat(specialNormal) || 0,
        holidayHours: parseFloat(specialHoliday) || 0,
      };
      totalHours = specialDetails.dayHours + specialDetails.nightHours + specialDetails.normalHours + specialDetails.holidayHours;
      amount = calculateRecordAmount(hourlyRate, type, totalHours, specialDetails);
    } else {
      amount = calculateRecordAmount(hourlyRate, type, totalHours);
    }

    if (totalHours <= 0) return;

    const newRecord: OvertimeRecord = {
      id: Date.now().toString(36) + Math.random().toString(36).substring(2),
      day,
      date,
      hours: totalHours,
      type,
      amount,
      specialNightDetails: specialDetails,
    };

    onAddRecord(newRecord);
    
    // Reset
    setHours("");
    setSpecialDay("");
    setSpecialNight("");
    setSpecialNormal("");
    setSpecialHoliday("");
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
      <h2 className="text-lg font-bold text-gray-800 mb-4">إضافة ساعات إضافية</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">اليوم</label>
            <select
              value={day}
              onChange={(e) => setDay(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {DAYS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">التاريخ</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-gray-500 mb-1">نوع الساعات</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as OvertimeType)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {type === OvertimeType.SPECIAL_NIGHT ? (
          <div className="bg-indigo-50/30 p-4 rounded-xl border border-indigo-100 space-y-3">
            <p className="text-xs font-bold text-indigo-700 mb-2">تفاصيل السهر</p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] text-gray-500 mb-1">ساعات نهاري</label>
                <input
                  type="number"
                  value={specialDay}
                  onChange={(e) => setSpecialDay(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-[10px] text-gray-500 mb-1">ساعات ليلي</label>
                <input
                  type="number"
                  value={specialNight}
                  onChange={(e) => setSpecialNight(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-[10px] text-gray-500 mb-1">ساعات عادي</label>
                <input
                  type="number"
                  value={specialNormal}
                  onChange={(e) => setSpecialNormal(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-[10px] text-gray-500 mb-1">ساعات عطلات</label>
                <input
                  type="number"
                  value={specialHoliday}
                  onChange={(e) => setSpecialHoliday(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm"
                  placeholder="0"
                />
              </div>
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-xs text-gray-500 mb-1">عدد الساعات</label>
            <input
              type="number"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="مثال: 3"
            />
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
        >
          <Plus size={20} />
          إضافة الساعات
        </button>
      </form>
    </div>
  );
}
