export const StatCard = ({
  title,
  value,
}: {
  title: string
  value: number | string
}) => (
  <article className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
    <p className="text-sm text-slate-400">{title}</p>
    <p className="mt-2 text-3xl font-semibold text-emerald-300">{value}</p>
  </article>
)
