import { motion } from 'framer-motion'

function getIntensity(count) {
  if (count === 0) return 'bg-white/5'
  if (count <= 1) return 'bg-violet-900/60'
  if (count <= 3) return 'bg-violet-700/70'
  if (count <= 6) return 'bg-violet-500/80'
  return 'bg-violet-400'
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function ContributionHeatmap({ heatmap }) {
  // Pad to start on Sunday
  const firstDayOfWeek = new Date(heatmap[0].date).getDay()
  const padded = [...Array(firstDayOfWeek).fill(null), ...heatmap]

  // Group into weeks
  const weeks = []
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-[#13131A] border border-white/10 rounded-xl p-5 col-span-full"
    >
      <h3 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-4">
        Contribution Heatmap — Last 90 Days
      </h3>
      <div className="flex gap-1 overflow-x-auto pb-1">
        {/* Day labels */}
        <div className="flex flex-col gap-1 mr-1 shrink-0">
          {DAYS.map(d => (
            <div key={d} className="h-3 w-6 text-[9px] text-white/20 flex items-center">
              {d[0]}
            </div>
          ))}
        </div>
        {/* Grid */}
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1 shrink-0">
            {Array.from({ length: 7 }).map((_, di) => {
              const cell = week[di]
              return (
                <div
                  key={di}
                  title={cell ? `${cell.date}: ${cell.count} commits` : ''}
                  className={`w-3 h-3 rounded-sm transition-colors ${cell ? getIntensity(cell.count) : 'bg-transparent'}`}
                />
              )
            })}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1.5 mt-3">
        <span className="text-white/30 text-[10px]">less</span>
        {['bg-white/5', 'bg-violet-900/60', 'bg-violet-700/70', 'bg-violet-500/80', 'bg-violet-400'].map((cls, i) => (
          <div key={i} className={`w-3 h-3 rounded-sm ${cls}`} />
        ))}
        <span className="text-white/30 text-[10px]">more</span>
      </div>
    </motion.div>
  )
}