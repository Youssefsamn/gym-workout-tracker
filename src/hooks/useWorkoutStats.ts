import { useMemo } from 'react'
import { useWorkoutStore } from '../store/workoutStore'

export const useWorkoutStats = () => {
  const exercises = useWorkoutStore((state) => state.exercises)

  return useMemo(() => {
    const sessions = exercises.flatMap((exercise) =>
      exercise.sessions.map((session) => ({ ...session, exerciseName: exercise.name })),
    )

    const totalSets = sessions.reduce((sum, session) => sum + session.sets.length, 0)
    const bestWeight = sessions
      .flatMap((session) => session.sets)
      .reduce((max, set) => Math.max(max, set.weight), 0)

    const progression = sessions
      .slice()
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .map((session) => ({
        date: new Date(session.date).toLocaleDateString(),
        maxWeight: session.sets.reduce((max, set) => Math.max(max, set.weight), 0),
        totalReps: session.sets.reduce((sum, set) => sum + set.reps, 0),
      }))

    return {
      exerciseCount: exercises.length,
      sessionCount: sessions.length,
      totalSets,
      bestWeight,
      progression,
      exercises,
    }
  }, [exercises])
}
