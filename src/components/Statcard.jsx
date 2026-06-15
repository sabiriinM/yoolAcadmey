export default function StatCard({ label, value, change, trend, icon }) {
  const isUp = trend === "up";
  const isDown = trend === "down";
  return (
    <div className="bg-white dark:bg-[#0e1117] border border-black/[0.07] dark:border-white/[0.07] rounded-xl p-4 hover:border-indigo-300/50 dark:hover:border-indigo-500/25 transition-colors duration-150">
      <div className="flex items-center gap-2 text-[11px] text-gray-500 dark:text-white/45 uppercase tracking-[0.06em] mb-2.5">
        {icon && <span className="text-gray-400 dark:text-white/25">{icon}</span>}
        {label}
      </div>
      <div className="text-[24px] font-semibold text-gray-900 dark:text-white tracking-tight leading-none mb-1.5">
        {value}
      </div>
      {change && (
        <div className={`text-[11px] flex items-center gap-1 ${isUp ? "text-emerald-500" : isDown ? "text-red-400" : "text-gray-400 dark:text-white/40"}`}>
          {isUp && (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
          )}
          {isDown && (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>
          )}
          {change}
        </div>
      )}
    </div>
  );
}