'use client'

import { useAccount } from 'wagmi'
import { ConnectWallet } from '@coinbase/onchainkit/wallet'

interface HeaderProps {
  activeTab: 'feed' | 'upload' | 'leaderboard'
  onTabChange: (tab: 'feed' | 'upload' | 'leaderboard') => void
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  const { isConnected } = useAccount()

  const tabs = [
    { id: 'feed' as const, label: 'Feed', icon: '🏠' },
    { id: 'upload' as const, label: 'Upload', icon: '📤' },
    { id: 'leaderboard' as const, label: 'Leaderboard', icon: '🏆' },
  ]

  return (
    <header className="bg-surface border-b border-surface">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <h1 className="text-2xl font-bold text-accent">MemeChain</h1>
            <nav className="flex space-x-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-primary text-text'
                      : 'text-text/70 hover:text-text hover:bg-surface'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            {isConnected && (
              <span className="text-sm text-text/70">
                Connected to Base
              </span>
            )}
            <ConnectWallet />
          </div>
        </div>
      </div>
    </header>
  )
}

