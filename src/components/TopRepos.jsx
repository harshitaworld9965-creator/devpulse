import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { motion } from 'framer-motion'

export default function TopRepos({ repos }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="bg-[#13131A] border border-white/10 rounded-xl p-5"
    >
      <h3 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-4">
        Top Repos by Stars
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={repos} layout="vertical" margin={{ left: 0, right: 16 }}>
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="name"
            width={110}
            tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11, fontFamily: 'JetBrains Mono, monospace' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{ background: '#13131A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
            labelStyle={{ color: '#fff', fontSize: 12 }}
            itemStyle={{ color: '#A78BFA' }}
            formatter={(val) => [`${val} stars`, '']}
          />
          <Bar dataKey="stars" radius={[0, 4, 4, 0]}>
            {repos.map((_, i) => (
              <Cell
                key={i}
                fill={`rgba(124, 58, 237, ${1 - i * 0.13})`}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}