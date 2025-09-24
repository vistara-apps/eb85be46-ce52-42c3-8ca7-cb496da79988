'use client'

import { useEffect, useState, useCallback } from 'react'
import { Leaderboard as LeaderboardType, User, Meme } from '@/types'
import { getLeaderboard, getUserProfile } from '@/lib/api'

interface LeaderboardEntry {
  leaderboard: LeaderboardType
  user: User
  meme: Meme
}

export function Leaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [period, setPeriod] = useState<'weekly' | 'monthly'>('weekly')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadLeaderboard = useCallback(async () => {
    try {
      setLoading(true)
      const leaderboardData = await getLeaderboard(period)

      // Fetch user and meme details for each entry
      const entriesWithDetails = await Promise.all(
        leaderboardData.map(async (entry) => {
          const [user, meme] = await Promise.all([
            getUserProfile(entry.winnerUserId),
            // In a real app, you'd have a getMemeById function
            Promise.resolve({
              memeId: entry.winningMemeId,
              creatorId: entry.winnerUserId,
              url: 'https://via.placeholder.com/200x150?text=Winning+Meme',
              type: 'image' as const,
              uploadDate: new Date(),
              score: 100,
              isLicensed: false,
            } as Meme),
          ])

          return { leaderboard: entry, user, meme }
        })
      )

      setEntries(entriesWithDetails)
    } catch (err) {
      setError('Failed to load leaderboard')
      console.error('Error loading leaderboard:', err)
    } finally {
      setLoading(false)
    }
  }, [period])

  useEffect(() => {
    loadLeaderboard()
  }, [loadLeaderboard])

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-text/70 mb-4">{error}</p>
        <button
          onClick={loadLeaderboard}
          className="btn btn-primary"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-text">Leaderboard</h2>

        <div className="flex space-x-2">
          <button
            onClick={() => setPeriod('weekly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              period === 'weekly'
                ? 'bg-primary text-text'
                : 'bg-surface text-text/70 hover:text-text'
            }`}
          >
            Weekly
          </button>
          <button
            onClick={() => setPeriod('monthly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              period === 'monthly'
                ? 'bg-primary text-text'
                : 'bg-surface text-text/70 hover:text-text'
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {entries.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-text/70">No winners yet for this period.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((entry, index) => (
            <div
              key={entry.leaderboard.leaderboardId}
              className={`card flex items-center space-x-4 ${
                index === 0 ? 'ring-2 ring-accent' : ''
              }`}
            >
              {/* Rank */}
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                index === 0 ? 'bg-accent text-bg' :
                index === 1 ? 'bg-primary text-text' :
                'bg-surface text-text'
              }`}>
                {index + 1}
              </div>

              {/* Meme Preview */}
              <div className="flex-shrink-0 w-16 h-16 bg-surface rounded-md overflow-hidden">
                <img
                  src={entry.meme.url}
                  alt="Winning meme"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* User Info */}
              <div className="flex-1">
                <p className="font-medium text-text">{entry.user.username}</p>
                <p className="text-sm text-text/70">
                  Score: {entry.meme.score} points
                </p>
              </div>

              {/* Reward */}
              <div className="text-right">
                <p className="font-semibold text-accent">
                  {entry.leaderboard.rewardAmount} ETH
                </p>
                <button className="text-xs text-primary hover:text-primary/80 mt-1">
                  Claim Reward
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

