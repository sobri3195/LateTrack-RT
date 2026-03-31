import { useEffect, useState } from 'react'
import BottomNav from './components/BottomNav'
import DashboardPage from './pages/DashboardPage'
import FollowUpPage from './pages/FollowUpPage'
import LateEffectsPage from './pages/LateEffectsPage'
import ProfilePage from './pages/ProfilePage'
import { initializeStorage, storage } from './utils/storage'

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [profile, setProfile] = useState(storage.getProfile())
  const [followUps, setFollowUps] = useState(storage.getFollowUps())
  const [lateEffects, setLateEffects] = useState(storage.getLateEffects())

  useEffect(() => {
    initializeStorage()
    setProfile(storage.getProfile())
    setFollowUps(storage.getFollowUps())
    setLateEffects(storage.getLateEffects())
  }, [])

  const saveProfile = (payload) => {
    setProfile(payload)
    storage.saveProfile(payload)
  }

  const saveFollowUps = (payload) => {
    setFollowUps(payload)
    storage.saveFollowUps(payload)
  }

  const saveLateEffects = (payload) => {
    setLateEffects(payload)
    storage.saveLateEffects(payload)
  }

  const resetAll = () => {
    storage.resetAll()
    setProfile(storage.getProfile())
    setFollowUps(storage.getFollowUps())
    setLateEffects(storage.getLateEffects())
  }

  return (
    <div className="mx-auto min-h-screen max-w-3xl bg-slate-50 pb-24">
      <main className="px-4 py-5">
        {activeTab === 'dashboard' && <DashboardPage profile={profile} followUps={followUps} lateEffects={lateEffects} />}
        {activeTab === 'followup' && <FollowUpPage followUps={followUps} onSave={saveFollowUps} />}
        {activeTab === 'lateeffects' && <LateEffectsPage lateEffects={lateEffects} onSave={saveLateEffects} />}
        {activeTab === 'profile' && (
          <ProfilePage
            profile={profile}
            onSave={saveProfile}
            onReset={resetAll}
            followUps={followUps}
            lateEffects={lateEffects}
          />
        )}
      </main>

      <BottomNav active={activeTab} onChange={setActiveTab} />
    </div>
  )
}

export default App
