import { RadialBarChart, RadialBar, ResponsiveContainer, Tooltip } from 'recharts'
import { motion } from 'framer-motion'

export default function IssueRatio({ issueStats }) {
  const { open, closed } = issueStats
  const total = open + closed

  const data = [
    { name: 'Closed', value: closed, fill: '#7C3AED' },
    { name: 'Open', value: open, fill: '#4C1D95' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
      className="bg-[#13131A] border border-white/10 rounded-xl p-5"
    >
      <h3 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-4">
        Issue Ratio <span className="normal-case text-white/20 font-normal">(estimated)</span>
      </h3>
      <ResponsiveContainer width="100%" height={160}>
        <RadialBarChart
          innerRadius="40%"
          outerRadius="80%"
          data={data}
          startAngle={180}
          endAngle={0}
        >
          <RadialBar dataKey="value" cornerRadius={4} />
          <Tooltip
            contentStyle={{ background: '#13131A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
            itemStyle={{ color: '#A78BFA' }}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="flex justify-center gap-6 mt-1">
        <div className="text-center">
          <p className="text-violet-400 font-mono font-bold text-xl">{open}</p>
          <p className="text-white/40 text-xs">open</p>
        </div>
        <div className="text-white/20 text-2xl self-center">/</div>
        <div className="text-center">
          <p className="text-white font-mono font-bold text-xl">{total}</p>
          <p className="text-white/40 text-xs">total (est.)</p>
        </div>
      </div>
    </motion.div>
  )
}