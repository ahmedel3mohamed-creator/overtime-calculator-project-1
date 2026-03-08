import { Calculator } from "lucide-react";

export default function Header() {
  return (
    <header className="flex flex-col items-center py-6 px-4 bg-white border-b border-gray-100 mb-4">
      <div className="w-12 h-12 bg-indigo-900 rounded-xl flex items-center justify-center shadow-lg mb-3">
        <Calculator className="text-white w-6 h-6" />
      </div>
      <h1 className="text-xl font-bold text-indigo-900">حاسبة الساعات الاضافية</h1>
    </header>
  );
}
