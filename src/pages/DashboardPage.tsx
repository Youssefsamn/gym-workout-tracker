import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { StatCard } from '../components/StatCard'
import { useWorkoutStats } from '../hooks/useWorkoutStats'

export const DashboardPage = () => {
  const stats = useWorkoutStats()

  return (
    <section className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Exercises" value={stats.exerciseCount} />
        <StatCard title="Sessions" value={stats.sessionCount} />
        <StatCard title="Total Sets" value={stats.totalSets} />
        <StatCard title="Best Weight (kg)" value={stats.bestWeight} />
      </div>

      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <h2 className="mb-4 text-lg font-semibold">Progress Overview</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={stats.progression}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Line type="monotone" dataKey="maxWeight" stroke="#34d399" strokeWidth={2} />
              <Line type="monotone" dataKey="totalReps" stroke="#60a5fa" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </article>
    </section>
  )
}
