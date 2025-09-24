export interface User {
  userId: string
  farcasterId?: string
  walletAddress: string
  username: string
  profilePicUrl?: string
  createdAt: Date
}

export interface Meme {
  memeId: string
  creatorId: string
  url: string
  type: 'image' | 'gif' | 'video'
  uploadDate: Date
  score: number
  isLicensed: boolean
  licenseRevenueSplit?: number
  tags?: string[]
}

export interface Vote {
  voteId: string
  userId: string
  memeId: string
  voteType: 'upvote' | 'downvote'
  voteDate: Date
}

export interface Leaderboard {
  leaderboardId: string
  period: 'weekly' | 'monthly'
  winnerUserId: string
  winningMemeId: string
  rewardAmount: number
}

export interface MemeWithCreator extends Meme {
  creator: User
  userVote?: 'upvote' | 'downvote'
}

