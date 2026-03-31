const StatCard = ({ icon: Icon, title, value, hint }) => (
  <div className="app-card">
    <div className="flex items-center justify-between">
      <p className="text-sm text-slate-500">{title}</p>
      {Icon && <Icon className="h-4 w-4 text-brand-600" />}
    </div>
    <p className="mt-3 text-2xl font-semibold text-slate-800">{value}</p>
    {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
  </div>
)

export default StatCard
