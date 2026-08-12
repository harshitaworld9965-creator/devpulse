import { motion, AnimatePresence } from 'framer-motion'
import { useGitHubUser } from '../hooks/useGitHubUser'
import { useRepos } from '../hooks/useRepos'
import { useActivity } from '../hooks/useActivity'
import UserProfile from '../components/UserProfile'
import LanguageDonut from '../components/LanguageDonut'
import TopRepos from '../components/TopRepos'
import CommitFrequency from '../components/CommitFrequency'
import IssueRatio from '../components/IssueRatio'
import ContributionHeatmap from '../components/ContributionHeatmap'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 }
  }
}

function SkeletonCard({ className = '' }) {
  return (
    <div className={`bg-[#13131A] border border-white/10 rounded-xl p-5 animate-pulse ${className}`}>
      <div className="h-3 w-24 bg-white/10 rounded mb-4" />
      <div className="h-32 bg-white/5 rounded" />
    </div>
  )
}

function ErrorState({ message }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="col-span-full flex flex-col items-center justify-center py-20 gap-3"
    >
      <p className="font-mono text-violet-400 text-4xl">404</p>
      <p className="text-white/60 text-sm">{message}</p>
    </motion.div>
  )
}

function EmptyState() {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-24 gap-3">
      <p className="font-mono text-white/10 text-5xl">{'>_'}</p>
      <p className="text-white/30 text-sm">enter a github username to begin</p>
    </div>
  )
}

export default function Dashboard({ username }) {
  const user = useGitHubUser(username)
  const repos = useRepos(username)
  const activity = useActivity(username)

  const loading = user.loading || repos.loading || activity.loading
  const error = user.error || repos.error || activity.error
  const ready = user.data && repos.data && activity.data

  if (!username) return <EmptyState />

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-8">
        <div className="col-span-full"><SkeletonCard /></div>
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard className="col-span-full" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="grid grid-cols-1 mt-8">
        <ErrorState message={error} />
      </div>
    )
  }

  if (!ready) return null

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={username}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-8"
      >
        {/* Full-width profile */}
        <div className="col-span-full">
          <UserProfile data={user.data} />
        </div>

        {/* Row 2 */}
        <LanguageDonut languages={repos.data.languages} />
        <TopRepos repos={repos.data.topRepos} />
        <IssueRatio issueStats={repos.data.issueStats} />

        {/* Row 3 */}
        <div className="md:col-span-2 xl:col-span-3">
          <CommitFrequency data={activity.data.commitFrequency} />
        </div>

        {/* Full-width heatmap */}
        <ContributionHeatmap heatmap={activity.data.heatmap} />
      </motion.div>
    </AnimatePresence>
  )
}