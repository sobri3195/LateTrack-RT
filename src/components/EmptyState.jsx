const EmptyState = ({ title, description }) => (
  <div className="app-card border-dashed text-center">
    <p className="font-medium text-slate-700">{title}</p>
    <p className="mt-1 text-sm text-slate-500">{description}</p>
  </div>
)

export default EmptyState
