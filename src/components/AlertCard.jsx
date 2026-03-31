import { AlertTriangle } from 'lucide-react'

const AlertCard = ({ title, description, tone = 'warning' }) => {
  const palette =
    tone === 'danger'
      ? 'border-rose-200 bg-rose-50 text-rose-800'
      : 'border-amber-200 bg-amber-50 text-amber-800'

  return (
    <div className={`app-card border ${palette}`}>
      <div className="flex gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5" />
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="mt-1 text-sm">{description}</p>
        </div>
      </div>
    </div>
  )
}

export default AlertCard
