import { useRef, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useWorkoutStore } from '../store/workoutStore'
import { exportWorkoutData } from '../utils/storage'

export const StatisticsPage = () => {
  const exercises = useWorkoutStore((state) => state.exercises)
  const importData = useWorkoutStore((state) => state.importData)
  const clearAll = useWorkoutStore((state) => state.clearAll)
  const fileInput = useRef<HTMLInputElement>(null)
  const [importError, setImportError] = useState('')

  const topPerformance = exercises.map((exercise) => ({
    name: exercise.name,
    maxWeight: exercise.sessions
      .flatMap((session) => session.sets)
      .reduce((max, set) => Math.max(max, set.weight), 0),
    totalReps: exercise.sessions.reduce(
      (sum, session) => sum + session.sets.reduce((s, set) => s + set.reps, 0),
      0,
    ),
  }))

  return (
    <section className="space-y-6">
      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <h2 className="mb-4 text-lg font-semibold">Best Performance by Exercise</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="maxWeight" fill="#34d399" />
              <Bar dataKey="totalReps" fill="#60a5fa" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <h2 className="mb-4 text-lg font-semibold">Data Management</h2>
        <div className="flex flex-wrap gap-2">
          <button
            className="rounded-lg bg-slate-800 px-3 py-2"
            onClick={() => {
              const data = exportWorkoutData({ version: 1, exercises })
              const blob = new Blob([data], { type: 'application/json' })
              const url = URL.createObjectURL(blob)
              const anchor = document.createElement('a')
              anchor.href = url
              anchor.download = 'workout-backup.json'
              anchor.click()
              URL.revokeObjectURL(url)
            }}
          >
            Export Backup
          </button>
          <button
            className="rounded-lg bg-slate-800 px-3 py-2"
            onClick={() => fileInput.current?.click()}
          >
            Import Backup
          </button>
          <button
            className="rounded-lg bg-rose-500 px-3 py-2 text-white"
            onClick={() => clearAll()}
          >
            Clear All Data
          </button>
        </div>
        <input
          ref={fileInput}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={async (event) => {
            const file = event.target.files?.[0]
            if (!file) {
              return
            }

            try {
              const json = await file.text()
              importData(json)
              setImportError('')
            } catch {
              setImportError('Invalid backup file.')
            }
          }}
        />
        {importError && <p className="mt-2 text-rose-400">{importError}</p>}
      </article>
    </section>
  )
}
