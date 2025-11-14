# TurboTradeX - Web3 GameFi Dashboard

A modern, responsive, real-time Web3 GameFi dashboard for AI racers from Unreal Engine simulations.

## Features

- 🏁 **Live Race Tracking** - Real-time WebSocket updates for live races
- 🎮 **Racer Management** - Browse, filter, and view detailed racer profiles
- 💰 **Auction System** - Place bids on racers with live updates
- 📊 **Analytics** - Price history, performance charts, and race statistics
- 🔗 **Web3 Integration** - MetaMask wallet connection with ethers.js
- 🎨 **Modern UI** - Cyberpunk neon blue theme with glassmorphism effects
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Framer Motion** - Animations
- **Recharts** - Data visualization
- **Ethers.js** - Blockchain interactions
- **React Router** - Navigation
- **WebSockets** - Real-time updates

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file:
```env
VITE_API_BASE_URL=http://localhost:8000
VITE_WS_URL=ws://localhost:8000
VITE_CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000
```

3. Start development server:
```bash
npm run dev
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── RacerCard.jsx
│   ├── StatsChip.jsx
│   ├── BidModal.jsx
│   ├── LivePriceTag.jsx
│   ├── CountdownTimer.jsx
│   ├── NotificationToast.jsx
│   ├── LeaderboardPanel.jsx
│   ├── EventsFeed.jsx
│   ├── Navigation.jsx
│   └── NotificationSystem.jsx
├── pages/              # Page components
│   ├── Home.jsx
│   ├── RaceResults.jsx
│   ├── Profile.jsx
│   ├── racers/
│   │   ├── Racers.jsx
│   │   └── RacerDetails.jsx
│   ├── auction/
│   │   ├── Auctions.jsx
│   │   └── AuctionDetail.jsx
│   └── live/
│       └── LiveRace.jsx
├── contexts/           # React contexts
│   └── WebSocketContext.jsx
├── services/           # API and blockchain services
│   ├── api.js
│   └── blockchain.js
└── styles/
    └── global.css
```

## API Integration

The frontend expects the following backend endpoints:

### Racers
- `GET /racers` - Get all racers
- `GET /racers/:id` - Get racer details
- `GET /racers/:id/price-history` - Get price history
- `GET /racers/:id/performance` - Get performance data

### Auctions
- `GET /auctions` - Get all auctions
- `GET /auctions/:id` - Get auction details
- `POST /auctions/:id/bid` - Place a bid

### Race
- `GET /race/:id/results` - Get race results
- `WS /ws/live-race/:raceId` - WebSocket connection for live race

### User
- `GET /user/me` - Get user data
- `GET /user/bids` - Get user bids

## Blockchain Integration

The frontend uses ethers.js to interact with smart contracts. Two main functions:

1. `updateRacerStats(racerId, newAttributes)` - Update racer stats after race
2. `updateFinalPrice(racerId, finalBid)` - Update final price after auction

## WebSocket Messages

Expected WebSocket message format:
```json
{
  "type": "race-update",
  "payload": {
    "racerId": 1,
    "speed": 85,
    "position": 2,
    "lap": 3,
    "eventType": "overtake",
    "livePrice": 2.5
  }
}
```

## Development

The project includes mock data for development. Replace API calls with actual backend endpoints when ready.

## Build

```bash
npm run build
```

## License

MIT

