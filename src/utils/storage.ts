import type { WorkoutData } from '../types/workout'

const STORAGE_KEY = 'gym-workout-tracker-v1'

export const loadWorkoutData = (): WorkoutData | null => {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    return null
  }

  try {
    const parsed = JSON.parse(raw) as WorkoutData
    if (!Array.isArray(parsed.exercises)) {
      return null
    }
    return parsed
  } catch {
    return null
  }
}

export const saveWorkoutData = (data: WorkoutData) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export const exportWorkoutData = (data: WorkoutData) => JSON.stringify(data, null, 2)

export const importWorkoutData = (json: string): WorkoutData => {
  const parsed = JSON.parse(json) as WorkoutData

  if (!parsed || !Array.isArray(parsed.exercises)) {
    throw new Error('Invalid backup file format')
  }

  return {
    version: 1,
    exercises: parsed.exercises,
  }
}
