export default function GlassCard({ children }) {
  return (
    <div className="bg-white/70 backdrop-blur-xl border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-sm">
      {children}
    </div>
  );
}
