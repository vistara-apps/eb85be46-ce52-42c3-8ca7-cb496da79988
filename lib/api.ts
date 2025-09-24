import { User, Meme, Vote, Leaderboard, MemeWithCreator } from '@/types'

// Mock API functions - replace with actual API calls
export async function getMemes(): Promise<MemeWithCreator[]> {
  // Mock data for development
  return [
    {
      memeId: '1',
      creatorId: 'user1',
      url: 'https://via.placeholder.com/400x300?text=Meme+1',
      type: 'image',
      uploadDate: new Date(),
      score: 42,
      isLicensed: false,
      creator: {
        userId: 'user1',
        walletAddress: '0x123...',
        username: 'meme_lord',
        profilePicUrl: 'https://via.placeholder.com/50',
        createdAt: new Date(),
      },
    },
    {
      memeId: '2',
      creatorId: 'user2',
      url: 'https://via.placeholder.com/400x300?text=Meme+2',
      type: 'image',
      uploadDate: new Date(),
      score: 28,
      isLicensed: false,
      creator: {
        userId: 'user2',
        walletAddress: '0x456...',
        username: 'funny_guy',
        profilePicUrl: 'https://via.placeholder.com/50',
        createdAt: new Date(),
      },
    },
  ]
}

export async function uploadMeme(file: File, type: string): Promise<Meme> {
  // Mock upload function
  const formData = new FormData()
  formData.append('file', file)

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000))

  return {
    memeId: Date.now().toString(),
    creatorId: 'current_user', // Replace with actual user ID
    url: URL.createObjectURL(file), // In real app, this would be the uploaded URL
    type: type as 'image' | 'gif' | 'video',
    uploadDate: new Date(),
    score: 0,
    isLicensed: false,
  }
}

export async function voteMeme(memeId: string, voteType: 'upvote' | 'downvote'): Promise<void> {
  // Mock vote function
  console.log(`Voting ${voteType} on meme ${memeId}`)
  // In real app, this would make an API call
}

export async function getLeaderboard(period: 'weekly' | 'monthly'): Promise<Leaderboard[]> {
  // Mock leaderboard data
  return [
    {
      leaderboardId: '1',
      period,
      winnerUserId: 'user1',
      winningMemeId: '1',
      rewardAmount: 100,
    },
  ]
}

export async function getUserProfile(userId: string): Promise<User> {
  // Mock user profile
  return {
    userId,
    walletAddress: '0x123...',
    username: 'meme_creator',
    profilePicUrl: 'https://via.placeholder.com/50',
    createdAt: new Date(),
  }
}

