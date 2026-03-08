import { useState, useEffect } from "react";
import SplashScreen from "./components/SplashScreen";
import Header from "./components/Header";
import SalaryCard from "./components/SalaryCard";
import OvertimeForm from "./components/OvertimeForm";
import OvertimeList from "./components/OvertimeList";
import TotalCard from "./components/TotalCard";
import Footer from "./components/Footer";
import ConfirmationModal from "./components/ConfirmationModal";
import { AppState, OvertimeRecord } from "./types";
import { loadState, saveState } from "./utils/storage";
import { calculateHourlyRate } from "./utils/calculations";
import { jsPDF } from "jspdf";
import * as XLSX from "xlsx";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [state, setState] = useState<AppState>(loadState());

  const [toast, setToast] = useState<string | null>(null);
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const handleSalaryChange = (newSalary: number) => {
    setState((prev) => ({ ...prev, salary: newSalary }));
    setToast("تم تحديث الراتب بنجاح");
  };

  const handleAddRecord = (record: OvertimeRecord) => {
    setState((prev) => ({
      ...prev,
      records: [record, ...prev.records],
    }));
    setToast("تمت إضافة الساعات بنجاح");
  };

  const handleDeleteRecord = (id: string) => {
    setState((prev) => ({
      ...prev,
      records: prev.records.filter((r) => r.id !== id),
    }));
    setToast("تم حذف السجل بنجاح");
  };

  const handleClearAll = () => {
    setIsClearModalOpen(true);
  };

  const confirmClearAll = () => {
    setState((prev) => ({ ...prev, records: [] }));
    setToast("تم مسح جميع السجلات");
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFont("courier");
    doc.text("Overtime Report", 20, 20);
    doc.text(`Total Salary: ${state.salary} EGP`, 20, 30);
    doc.text(`Total Overtime: ${totalAmount} EGP`, 20, 40);
    
    let y = 60;
    state.records.forEach((r, i) => {
      doc.text(`${i+1}. ${r.date} - ${r.type} - ${r.hours}h - ${r.amount} EGP`, 20, y);
      y += 10;
    });
    
    doc.save("overtime_report.pdf");
  };

  const handleExportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(state.records.map(r => ({
      "اليوم": r.day,
      "التاريخ": r.date,
      "عدد الساعات": r.hours,
      "النوع": r.type,
      "المبلغ (جنيه)": r.amount
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Overtime");
    XLSX.writeFile(wb, "overtime_records.xlsx");
  };

  const handleExportProject = async () => {
    setToast("جاري تحضير ملف المشروع...");
    try {
      const response = await fetch("/api/export-project");
      if (!response.ok) throw new Error("Export failed");
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "overtime-calculator-project.zip";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      setToast("تم تحميل المشروع بنجاح");
    } catch (error) {
      console.error(error);
      setToast("فشل تصدير المشروع");
    }
  };

  const totalAmount = state.records.reduce((sum, r) => sum + r.amount, 0);
  const hourlyRate = calculateHourlyRate(state.salary);

  if (loading) return <SplashScreen />;

  return (
    <div className="min-h-screen bg-gray-50 text-right" dir="rtl">
      <div className="max-w-md mx-auto min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 px-4 pb-24">
          <SalaryCard 
            salary={state.salary} 
            onSalaryChange={handleSalaryChange} 
          />
          
          <OvertimeForm 
            hourlyRate={hourlyRate} 
            onAddRecord={handleAddRecord} 
          />
          
          <OvertimeList 
            records={state.records} 
            onDeleteRecord={handleDeleteRecord} 
          />
          
          <TotalCard 
            totalAmount={totalAmount} 
            onClearAll={handleClearAll}
            onExportPDF={handleExportPDF}
            onExportExcel={handleExportExcel}
            onExportProject={handleExportProject}
          />
        </main>

        <Footer />

        <ConfirmationModal
          isOpen={isClearModalOpen}
          onClose={() => setIsClearModalOpen(false)}
          onConfirm={confirmClearAll}
          title="مسح جميع السجلات"
          message="هل أنت متأكد من رغبتك في مسح جميع سجلات الساعات الإضافية؟ لا يمكن التراجع عن هذا الإجراء."
        />

        {/* Toast Notification */}
        {toast && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-gray-800 text-white px-6 py-3 rounded-full text-sm font-bold shadow-2xl animate-bounce">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
