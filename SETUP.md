# TurboTradeX Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_API_BASE_URL=http://localhost:8000
   VITE_WS_URL=ws://localhost:8000
   VITE_CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:3000`

## Features Overview

### 🏠 Home Page
- Dashboard with upcoming races
- Live race banner
- Top racers leaderboard
- Top bids today
- Quick stats overview

### 🏎️ Racers Page
- Browse all racers with filtering
- Filter by: Speed, Rating, Aggression, Price
- Search functionality
- Card grid layout

### 📊 Racer Details Page
- Full NFT-style profile
- Stats visualization
- Price history chart
- Performance chart
- Current bids
- Place bid functionality

### 🏁 Live Race Page
- Real-time WebSocket updates
- Live leaderboard with position changes
- Race progress visualization
- Live price chart
- Events feed (overtakes, crashes, laps)

### 🔨 Auctions Page
- Browse active auctions
- Countdown timers
- Current bid display
- Quick bid placement

### 📈 Auction Detail Page
- Full auction information
- Bid history ladder
- Place bid form
- Auction rules
- Live status updates

### 🏆 Race Results Page
- Final standings table
- Winner highlight
- Updated stats display
- XP and rating changes
- Performance analytics charts

### 👤 Profile Page
- Wallet connection (MetaMask)
- My active bids
- Bidding history
- Rewards overview
- Favorite racers

## WebSocket Integration

The app connects to WebSocket for live race updates. Expected message format:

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

## Blockchain Integration

### Smart Contract Functions

1. **updateRacerStats**
   - Called after race completion
   - Updates racer attributes on-chain

2. **updateFinalPrice**
   - Called after auction ends
   - Updates final NFT price

### Wallet Connection

The app uses MetaMask for wallet connections. Users need to:
1. Install MetaMask extension
2. Click "Connect Wallet" button
3. Approve connection

## Mock Data

The app includes mock data for development. Replace API calls in:
- `src/services/api.js`
- Individual page components

## Styling

- **Theme**: Cyberpunk neon blue
- **Framework**: TailwindCSS
- **Animations**: Framer Motion
- **Charts**: Recharts

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme.

### Components
All reusable components are in `src/components/`

### Pages
All pages are in `src/pages/` with organized subdirectories.

## Production Build

```bash
npm run build
```

The build output will be in the `dist/` directory.

## Troubleshooting

### WebSocket Connection Issues
- Check `VITE_WS_URL` in `.env`
- Ensure backend WebSocket server is running
- Check browser console for connection errors

### Wallet Connection Issues
- Ensure MetaMask is installed
- Check if contract address is correct
- Verify network configuration

### API Errors
- Verify `VITE_API_BASE_URL` in `.env`
- Check backend server is running
- Review API endpoint responses

## Next Steps

1. Connect to your backend API
2. Update contract address
3. Configure WebSocket endpoint
4. Customize styling if needed
5. Add additional features as required

