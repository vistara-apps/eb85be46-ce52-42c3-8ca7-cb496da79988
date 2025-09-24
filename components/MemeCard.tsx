'use client'

import { useState } from 'react'
import Image from 'next/image'
import { MemeWithCreator } from '@/types'
import { voteMeme } from '@/lib/api'

interface MemeCardProps {
  meme: MemeWithCreator
  onVote?: () => void
}

export function MemeCard({ meme, onVote }: MemeCardProps) {
  const [isVoting, setIsVoting] = useState(false)
  const [userVote, setUserVote] = useState<'upvote' | 'downvote' | null>(meme.userVote || null)

  const handleVote = async (voteType: 'upvote' | 'downvote') => {
    if (isVoting) return

    setIsVoting(true)
    try {
      await voteMeme(meme.memeId, voteType)
      setUserVote(voteType)
      onVote?.()
    } catch (error) {
      console.error('Failed to vote:', error)
    } finally {
      setIsVoting(false)
    }
  }

  return (
    <div className="card animate-fade-in">
      {/* Creator Info */}
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-sm font-bold">
          {meme.creator.username.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="font-medium text-text">{meme.creator.username}</p>
          <p className="text-xs text-text/70">
            {meme.uploadDate.toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Meme Image */}
      <div className="relative aspect-video mb-4 rounded-md overflow-hidden bg-surface">
        <Image
          src={meme.url}
          alt="Meme"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Vote Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => handleVote('upvote')}
            disabled={isVoting}
            className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-all duration-200 ${
              userVote === 'upvote'
                ? 'bg-accent text-bg'
                : 'bg-surface hover:bg-surface/80 text-text'
            }`}
          >
            <span>👍</span>
            <span className="font-medium">
              {userVote === 'upvote' ? meme.score + 1 : meme.score}
            </span>
          </button>

          <button
            onClick={() => handleVote('downvote')}
            disabled={isVoting}
            className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-all duration-200 ${
              userVote === 'downvote'
                ? 'bg-primary text-text'
                : 'bg-surface hover:bg-surface/80 text-text'
            }`}
          >
            <span>👎</span>
          </button>
        </div>

        {meme.isLicensed && (
          <div className="text-xs text-accent font-medium">
            Licensed
          </div>
        )}
      </div>
    </div>
  )
}

