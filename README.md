# MemeChain

**Upload, Vote, Earn: Your Memes, Your Rewards**

A meme-sharing platform built on Base where users can upload, vote on, and monetize their memes through a tokenized reward system.

## Features

### Core Functionality
- **Meme Upload**: Users can upload images, GIFs, and short videos
- **Voting System**: Upvote/downvote memes to determine popularity scores
- **Leaderboards**: Weekly and monthly rankings of top-performing memes and creators
- **Creator Rewards**: Automated payouts for high-performing content
- **Content Moderation**: Basic flagging system for inappropriate content

### Monetization
- Free meme distribution with ad support for low-performing content
- Licensing opportunities for high-performing memes
- Revenue sharing between platform and creators

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Blockchain**: Base Network
- **Wallet Integration**: Coinbase Wallet, OnchainKit
- **Styling**: Tailwind CSS with custom design system
- **State Management**: React Query + Wagmi
- **Type Safety**: TypeScript

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Coinbase Wallet or compatible Web3 wallet

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd memechain
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your API keys:
```
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx          # Main page
│   └── providers.tsx     # Web3 providers
├── components/            # React components
│   ├── Header.tsx        # Navigation header
│   ├── MemeCard.tsx      # Individual meme display
│   ├── MemeFeed.tsx      # Meme feed component
│   ├── UploadForm.tsx    # Meme upload form
│   └── Leaderboard.tsx   # Leaderboard display
├── lib/                  # Utility functions
│   └── api.ts           # API functions (mock)
├── types/               # TypeScript type definitions
│   └── index.ts         # Data model types
└── utils/               # Helper utilities
```

## Data Models

### User
- `userId`: Unique identifier
- `farcasterId`: Optional Farcaster identity
- `walletAddress`: Base wallet address
- `username`: Display name
- `profilePicUrl`: Profile picture URL
- `createdAt`: Account creation date

### Meme
- `memeId`: Unique identifier
- `creatorId`: Creator's user ID
- `url`: Media file URL
- `type`: Content type (image/gif/video)
- `uploadDate`: Upload timestamp
- `score`: Current vote score
- `isLicensed`: Licensing status
- `licenseRevenueSplit`: Revenue split percentage

### Vote
- `voteId`: Unique identifier
- `userId`: Voter's user ID
- `memeId`: Target meme ID
- `voteType`: upvote/downvote
- `voteDate`: Vote timestamp

### Leaderboard
- `leaderboardId`: Unique identifier
- `period`: weekly/monthly
- `winnerUserId`: Winning user ID
- `winningMemeId`: Winning meme ID
- `rewardAmount`: Prize amount

## API Integration

The app integrates with several APIs:

- **Farcaster Identity API**: User authentication and profile data
- **Base Protocol**: Wallet interactions and on-chain transactions
- **IPFS/Pinata**: Decentralized file storage for memes
- **Base MiniKit SDK**: In-frame interactions and wallet integration

## Deployment

### Base Mini App Requirements
- Must be served over HTTPS
- Compatible with Base Wallet's frame system
- Implements required MiniKit SDK methods

### Build for Production
```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Business Model

**Type**: Experimental Freemium
- **Free Tier**: Basic meme upload and voting
- **Premium Features**: Advanced analytics, priority visibility
- **Revenue Streams**:
  - Ad revenue from low-performing content
  - Licensing fees for high-performing memes
  - Creator subscription fees
  - Transaction fees on rewards

The experimental nature leverages Base's blockchain infrastructure for transparent reward distribution and content ownership.

