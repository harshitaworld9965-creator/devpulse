import { motion } from 'framer-motion'

export default function UserProfile({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-5 bg-[#13131A] border border-white/10 rounded-xl p-5"
    >
      <img
        src={data.avatar_url}
        alt={data.login}
        className="w-16 h-16 rounded-full ring-2 ring-violet-500/40"
      />
      <div className="flex-1 min-w-0">
        <h2 className="text-white font-semibold text-lg leading-tight truncate">
          {data.name || data.login}
        </h2>
        <p className="text-white/40 text-sm font-mono">@{data.login}</p>
        {data.bio && (
          <p className="text-white/60 text-sm mt-1 truncate">{data.bio}</p>
        )}
      </div>
      <div className="flex gap-6 shrink-0">
        {[
          { label: 'followers', value: data.followers },
          { label: 'following', value: data.following },
          { label: 'repos', value: data.public_repos },
        ].map(({ label, value }) => (
          <div key={label} className="text-center">
            <p className="text-white font-mono font-bold text-lg">{value}</p>
            <p className="text-white/40 text-xs">{label}</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}