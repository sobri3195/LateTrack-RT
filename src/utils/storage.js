import { seedFollowUps, seedLateEffects, seedProfile } from '../data/seedData'

const KEYS = {
  profile: 'latetrack_profile',
  followUps: 'latetrack_followups',
  lateEffects: 'latetrack_lateeffects',
}

const parseSafe = (value, fallback) => {
  try {
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

export function initializeStorage() {
  if (!localStorage.getItem(KEYS.profile)) {
    localStorage.setItem(KEYS.profile, JSON.stringify(seedProfile))
    localStorage.setItem(KEYS.followUps, JSON.stringify(seedFollowUps))
    localStorage.setItem(KEYS.lateEffects, JSON.stringify(seedLateEffects))
  }
}

export const storage = {
  getProfile: () => parseSafe(localStorage.getItem(KEYS.profile), seedProfile),
  saveProfile: (payload) => localStorage.setItem(KEYS.profile, JSON.stringify(payload)),
  getFollowUps: () => parseSafe(localStorage.getItem(KEYS.followUps), []),
  saveFollowUps: (payload) => localStorage.setItem(KEYS.followUps, JSON.stringify(payload)),
  getLateEffects: () => parseSafe(localStorage.getItem(KEYS.lateEffects), []),
  saveLateEffects: (payload) => localStorage.setItem(KEYS.lateEffects, JSON.stringify(payload)),
  resetAll: () => {
    localStorage.setItem(KEYS.profile, JSON.stringify(seedProfile))
    localStorage.setItem(KEYS.followUps, JSON.stringify(seedFollowUps))
    localStorage.setItem(KEYS.lateEffects, JSON.stringify(seedLateEffects))
  },
}
