import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { motion } from 'framer-motion'

const COLORS = ['#7C3AED', '#8B5CF6', '#A78BFA', '#6D28D9', '#4C1D95', '#DDD6FE']

export default function LanguageDonut({ languages }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-[#13131A] border border-white/10 rounded-xl p-5"
    >
      <h3 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-4">
        Top Languages
      </h3>
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie
            data={languages}
            dataKey="count"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={75}
            paddingAngle={3}
          >
            {languages.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: '#13131A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
            labelStyle={{ color: '#fff' }}
            itemStyle={{ color: '#A78BFA' }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-wrap gap-x-4 gap-y-2 mt-2">
        {languages.map((lang, i) => (
          <div key={lang.name} className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
            <span className="text-white/60 text-xs">{lang.name}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}