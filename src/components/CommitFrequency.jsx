import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { motion } from 'framer-motion'

export default function CommitFrequency({ data }) {
  const formatted = data.map(d => ({
    ...d,
    label: d.date.slice(5), // "MM-DD"
  }))

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-[#13131A] border border-white/10 rounded-xl p-5"
    >
      <h3 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-4">
        Commit Frequency — Last 30 Days
      </h3>
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={formatted}>
          <defs>
            <linearGradient id="commitGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="label"
            tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            interval={6}
          />
          <YAxis hide />
          <Tooltip
            contentStyle={{ background: '#13131A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
            labelStyle={{ color: '#fff', fontSize: 11 }}
            itemStyle={{ color: '#A78BFA' }}
            formatter={(val) => [`${val} commits`, '']}
          />
          <Area
            type="monotone"
            dataKey="commits"
            stroke="#7C3AED"
            strokeWidth={2}
            fill="url(#commitGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  )
}