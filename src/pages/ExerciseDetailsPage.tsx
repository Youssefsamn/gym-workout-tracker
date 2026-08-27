import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useWorkoutStore } from '../store/workoutStore'

interface EditableSet {
  reps: number
  weight: number
}

const emptySet = (): EditableSet => ({ reps: 10, weight: 20 })

export const ExerciseDetailsPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const exercise = useWorkoutStore((state) =>
    state.exercises.find((exerciseItem) => exerciseItem.id === id),
  )
  const addSession = useWorkoutStore((state) => state.addSession)
  const [sets, setSets] = useState<EditableSet[]>([emptySet()])

  const canSave = useMemo(
    () => sets.every((set) => set.reps > 0 && set.weight >= 0),
    [sets],
  )

  if (!exercise) {
    return (
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <p className="mb-4">Exercise not found.</p>
        <button className="rounded-lg bg-slate-800 px-3 py-2" onClick={() => navigate('/exercises')}>
          Back
        </button>
      </section>
    )
  }

  return (
    <section className="space-y-6">
      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <h2 className="text-xl font-semibold">{exercise.name}</h2>
        <p className="text-slate-400">
          {exercise.muscleGroup} • {exercise.category}
        </p>
      </article>

      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <h3 className="mb-3 text-lg font-semibold">Log Session</h3>
        <div className="space-y-3">
          {sets.map((set, index) => (
            <div key={index} className="grid gap-2 sm:grid-cols-2">
              <input
                type="number"
                value={set.reps}
                min={1}
                onChange={(event) => {
                  const next = sets.slice()
                  next[index] = { ...next[index], reps: Number(event.target.value) }
                  setSets(next)
                }}
                className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2"
                placeholder="Reps"
              />
              <input
                type="number"
                value={set.weight}
                min={0}
                onChange={(event) => {
                  const next = sets.slice()
                  next[index] = { ...next[index], weight: Number(event.target.value) }
                  setSets(next)
                }}
                className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2"
                placeholder="Weight (kg)"
              />
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            className="rounded-lg bg-slate-800 px-3 py-2"
            onClick={() => setSets((current) => [...current, emptySet()])}
            type="button"
          >
            Add Set
          </button>
          <button
            className="rounded-lg bg-emerald-400 px-3 py-2 font-medium text-slate-950 disabled:opacity-40"
            disabled={!canSave}
            onClick={() => {
              addSession(exercise.id, sets)
              setSets([emptySet()])
            }}
            type="button"
          >
            Save Session
          </button>
        </div>
      </article>

      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <h3 className="mb-3 text-lg font-semibold">History</h3>
        <div className="space-y-3">
          {exercise.sessions.length === 0 && <p className="text-slate-400">No sessions yet.</p>}
          {exercise.sessions.map((session) => (
            <div key={session.id} className="rounded-lg border border-slate-700 p-3">
              <p className="mb-2 text-sm text-slate-400">
                {new Date(session.date).toLocaleString()} • {session.sets.length} sets
              </p>
              <div className="space-y-1 text-sm">
                {session.sets.map((set, idx) => (
                  <p key={set.id}>
                    Set {idx + 1}: {set.reps} reps × {set.weight} kg
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </article>
    </section>
  )
}
