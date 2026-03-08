import { motion } from "motion/react";

export default function SplashScreen() {
  return (
    <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className="w-24 h-24 bg-indigo-900 rounded-3xl flex items-center justify-center shadow-xl mb-6">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-12 h-12"
          >
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-indigo-900 font-sans tracking-tight">
          حاسبة الساعات الاضافية
        </h1>
        <p className="text-gray-400 mt-2 text-sm">جاري التحميل...</p>
      </motion.div>
    </div>
  );
}
