import { Activity, CalendarCheck2, Home, UserRound } from 'lucide-react'

const menus = [
  { key: 'dashboard', label: 'Dashboard', icon: Home },
  { key: 'followup', label: 'Follow-up', icon: CalendarCheck2 },
  { key: 'lateeffects', label: 'Late Effects', icon: Activity },
  { key: 'profile', label: 'Profile', icon: UserRound },
]

const BottomNav = ({ active, onChange }) => (
  <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur">
    <div className="mx-auto grid max-w-3xl grid-cols-4 px-2 py-2">
      {menus.map((menu) => {
        const Icon = menu.icon
        const isActive = active === menu.key
        return (
          <button
            key={menu.key}
            onClick={() => onChange(menu.key)}
            className={`flex flex-col items-center gap-1 rounded-xl py-2 text-xs ${
              isActive ? 'text-brand-600' : 'text-slate-500'
            }`}
          >
            <Icon className="h-5 w-5" />
            {menu.label}
          </button>
        )
      })}
    </div>
  </nav>
)

export default BottomNav
