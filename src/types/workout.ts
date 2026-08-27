export type ExerciseCategory = 'Strength' | 'Cardio' | 'Bodyweight'

export interface WorkoutSet {
  id: string
  reps: number
  weight: number
}

export interface WorkoutSession {
  id: string
  date: string
  sets: WorkoutSet[]
}

export interface Exercise {
  id: string
  name: string
  muscleGroup: string
  category: ExerciseCategory
  sessions: WorkoutSession[]
  createdAt: string
}

export interface WorkoutData {
  version: number
  exercises: Exercise[]
}
