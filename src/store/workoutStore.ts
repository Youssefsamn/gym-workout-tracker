import { create } from 'zustand'
import type {
  Exercise,
  ExerciseCategory,
  WorkoutData,
  WorkoutSession,
  WorkoutSet,
} from '../types/workout'
import { importWorkoutData, loadWorkoutData, saveWorkoutData } from '../utils/storage'

interface WorkoutStore {
  exercises: Exercise[]
  addExercise: (input: {
    name: string
    muscleGroup: string
    category: ExerciseCategory
  }) => void
  addSession: (exerciseId: string, sets: Array<Pick<WorkoutSet, 'reps' | 'weight'>>) => void
  importData: (json: string) => void
  clearAll: () => void
}

const seedData: Exercise[] = [
  {
    id: crypto.randomUUID(),
    name: 'Bench Press',
    muscleGroup: 'Chest',
    category: 'Strength',
    createdAt: new Date().toISOString(),
    sessions: [],
  },
]

const initialData = loadWorkoutData()?.exercises ?? seedData

const persist = (exercises: Exercise[]) => {
  const payload: WorkoutData = { version: 1, exercises }
  saveWorkoutData(payload)
}

export const useWorkoutStore = create<WorkoutStore>((set) => ({
  exercises: initialData,
  addExercise: (input) => {
    set((state) => {
      const updated = [
        {
          id: crypto.randomUUID(),
          name: input.name,
          muscleGroup: input.muscleGroup,
          category: input.category,
          sessions: [],
          createdAt: new Date().toISOString(),
        },
        ...state.exercises,
      ]
      persist(updated)
      return { exercises: updated }
    })
  },
  addSession: (exerciseId, sets) => {
    set((state) => {
      const updated = state.exercises.map((exercise) => {
        if (exercise.id !== exerciseId) {
          return exercise
        }

        const session: WorkoutSession = {
          id: crypto.randomUUID(),
          date: new Date().toISOString(),
          sets: sets.map((setInput) => ({
            id: crypto.randomUUID(),
            reps: setInput.reps,
            weight: setInput.weight,
          })),
        }

        return {
          ...exercise,
          sessions: [session, ...exercise.sessions],
        }
      })

      persist(updated)
      return { exercises: updated }
    })
  },
  importData: (json) => {
    const imported = importWorkoutData(json)
    set({ exercises: imported.exercises })
    persist(imported.exercises)
  },
  clearAll: () => {
    set({ exercises: [] })
    persist([])
  },
}))
