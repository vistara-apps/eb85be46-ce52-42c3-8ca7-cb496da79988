'use client'

import { useState } from 'react'
import { MemeFeed } from '@/components/MemeFeed'
import { UploadForm } from '@/components/UploadForm'
import { Leaderboard } from '@/components/Leaderboard'
import { Header } from '@/components/Header'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'feed' | 'upload' | 'leaderboard'>('feed')

  return (
    <div className="min-h-screen bg-bg">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="container mx-auto px-4 py-6">
        {activeTab === 'feed' && <MemeFeed />}
        {activeTab === 'upload' && <UploadForm />}
        {activeTab === 'leaderboard' && <Leaderboard />}
      </main>
    </div>
  )
}

