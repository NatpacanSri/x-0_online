# Tic-Tac-Toe Multiplayer Game 🎮

A real-time multiplayer Tic-Tac-Toe game built with React, TypeScript, Socket.io, and Tailwind CSS.

## 🚀 Features

- ✨ Real-time multiplayer gameplay
- 🎨 Beautiful UI with Tailwind CSS
- 🔒 TypeScript for type safety
- 🌐 WebSocket communication with Socket.io
- 📱 Responsive design
- 🎯 Room-based game system
- 🏆 Winner detection and announcements

## 📁 Project Structure

```
game/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── hooks/       # Custom hooks
│   │   ├── types/       # TypeScript types
│   │   └── App.tsx      # Main app component
│   └── package.json
│
└── server/          # Node.js backend
    ├── src/
    │   ├── models/      # Game models
    │   ├── services/    # Game logic
    │   ├── types/       # TypeScript types
    │   └── index.ts     # Server entry point
    └── package.json
```

## 🛠️ Tech Stack

### Frontend
- **React** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Socket.io Client** - WebSocket client

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **Socket.io** - WebSocket server
- **TypeScript** - Type safety

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

1. **Install dependencies for both client and server:**

```bash
# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install
```

## 🎯 Running the Application

### Start the Backend Server

```bash
cd server
npm run dev
```

The server will start on `http://localhost:3001`

### Start the Frontend

Open a new terminal:

```bash
cd client
npm run dev
```

The client will start on `http://localhost:5173`

## 🎮 How to Play

1. **Create a Room:**
   - Enter your name
   - Click "Create New Room"
   - You'll get a room code (e.g., "ABC123")

2. **Join a Room:**
   - Click "Join Existing Room"
   - Enter your name
   - Enter the room code
   - Click "Join Room"

3. **Play:**
   - Player 1 (X) goes first
   - Click on an empty square to make your move
   - The game detects winners automatically
   - You can restart or leave after the game ends

## 🔧 Development Scripts

### Client
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Server
```bash
npm run dev      # Start development server with nodemon
npm run build    # Compile TypeScript
npm start        # Run compiled JavaScript
```

## 🌐 API Endpoints

### WebSocket Events

**Client → Server:**
- `createRoom` - Create a new game room
- `joinRoom` - Join an existing room
- `makeMove` - Make a move on the board
- `restartGame` - Restart the current game
- `leaveRoom` - Leave the current room

**Server → Client:**
- `roomCreated` - Room created successfully
- `playerJoined` - Another player joined
- `gameStart` - Game started
- `boardUpdate` - Board state updated
- `gameOver` - Game finished
- `gameRestarted` - Game restarted
- `playerLeft` - Player disconnected
- `error` - Error occurred

### HTTP Endpoint
- `GET /health` - Health check endpoint

## 🎨 Customization

### Changing Server Port

Edit `server/src/index.ts`:
```typescript
const PORT = process.env.PORT || 3001;
```

Also update `client/src/hooks/useGame.ts`:
```typescript
const SOCKET_URL = 'http://localhost:3001';
```

### Styling

All styles are in Tailwind CSS. Customize colors in `client/tailwind.config.js`

## 🐛 Troubleshooting

**Connection Issues:**
- Make sure the server is running on port 3001
- Check CORS settings in `server/src/index.ts`
- Verify Socket.io URL in `client/src/hooks/useGame.ts`

**Build Errors:**
- Delete `node_modules` and reinstall
- Clear Vite cache: `rm -rf client/.vite`
- Rebuild TypeScript: `cd server && npm run build`

## 📝 License

MIT

## 👨‍💻 Author

Built with ❤️ using React, TypeScript, and Socket.io

---

Enjoy playing! 🎉
