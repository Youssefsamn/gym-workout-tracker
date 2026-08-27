import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { ExerciseCategory } from '../types/workout'
import { useWorkoutStore } from '../store/workoutStore'

const categories: ExerciseCategory[] = ['Strength', 'Cardio', 'Bodyweight']

export const ExercisesPage = () => {
  const exercises = useWorkoutStore((state) => state.exercises)
  const addExercise = useWorkoutStore((state) => state.addExercise)
  const [name, setName] = useState('')
  const [muscleGroup, setMuscleGroup] = useState('')
  const [category, setCategory] = useState<ExerciseCategory>('Strength')

  return (
    <section className="space-y-6">
      <form
        className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-4 md:grid-cols-4"
        onSubmit={(event) => {
          event.preventDefault()
          if (!name.trim() || !muscleGroup.trim()) {
            return
          }
          addExercise({ name: name.trim(), muscleGroup: muscleGroup.trim(), category })
          setName('')
          setMuscleGroup('')
        }}
      >
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Exercise name"
          className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2"
        />
        <input
          value={muscleGroup}
          onChange={(event) => setMuscleGroup(event.target.value)}
          placeholder="Target muscle"
          className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2"
        />
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value as ExerciseCategory)}
          className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2"
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <button className="rounded-lg bg-emerald-400 px-3 py-2 font-medium text-slate-950" type="submit">
          Add Exercise
        </button>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {exercises.map((exercise) => (
          <article key={exercise.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-lg font-semibold">{exercise.name}</h2>
                <p className="text-sm text-slate-400">
                  {exercise.muscleGroup} • {exercise.category}
                </p>
              </div>
              <Link
                to={`/exercises/${exercise.id}`}
                className="rounded-lg bg-slate-800 px-3 py-2 text-sm hover:bg-slate-700"
              >
                Details
              </Link>
            </div>
            <p className="mt-3 text-sm text-slate-400">Sessions: {exercise.sessions.length}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
