'use client'

import { useEffect, useState } from 'react'
import { MemeWithCreator } from '@/types'
import { getMemes } from '@/lib/api'
import { MemeCard } from './MemeCard'

export function MemeFeed() {
  const [memes, setMemes] = useState<MemeWithCreator[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadMemes = async () => {
    try {
      setLoading(true)
      const memeData = await getMemes()
      setMemes(memeData)
    } catch (err) {
      setError('Failed to load memes')
      console.error('Error loading memes:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMemes()
  }, [])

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
          onClick={loadMemes}
          className="btn btn-primary"
        >
          Try Again
        </button>
      </div>
    )
  }

  if (memes.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-text/70 mb-4">No memes yet! Be the first to upload one.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-text">Latest Memes</h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {memes.map((meme) => (
          <MemeCard
            key={meme.memeId}
            meme={meme}
            onVote={loadMemes}
          />
        ))}
      </div>
    </div>
  )
}

