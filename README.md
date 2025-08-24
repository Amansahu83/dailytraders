# Daily Traders - Stock Trading Platform

A full-stack stock trading application with React frontend, Node.js backend, and Telegram bot integration.

## Features

### Frontend (React)
- 📊 Interactive stock charts with EMA overlays (10, 20, 50, 200)
- 📈 RSI indicator display
- 🎯 Highlighted last-day candle
- 📱 Responsive trader-friendly design
- 🔐 JWT authentication

### Backend (Node.js)
- 🗄️ MongoDB integration for stock data
- 📊 Technical indicators calculation (RSI, EMA)
- 🔌 REST API endpoints
- 🔒 JWT authentication
- 📈 Mock stock data generation

### Telegram Bot
- 🤖 Real-time stock alerts
- 📊 Technical analysis notifications
- 🏆 Top stocks updates
- ⚡ Automated breakout alerts

## Quick Start

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. Start MongoDB
```bash
# Install MongoDB locally or use MongoDB Atlas
mongod
```

### 3. Run Application
```bash
npm run dev
```

### 4. Setup Telegram Bot (Optional)
1. Create bot with @BotFather on Telegram
2. Replace `YOUR_BOT_TOKEN` in `telegram-bot/bot.js`
3. Run: `cd telegram-bot && npm start`

## API Endpoints

- `POST /api/register` - User registration
- `POST /api/login` - User login
- `GET /api/stock/:symbol/indicators` - Get stock indicators
- `GET /api/stock/top500` - Get top 500 stocks

## Default Login
- Email: `test@example.com`
- Password: `password`

## Tech Stack
- **Frontend**: React, Chart.js, Axios
- **Backend**: Node.js, Express, MongoDB, JWT
- **Bot**: Telegram Bot API
- **Indicators**: Custom RSI & EMA calculations

## Project Structure
```
dailytraders/
├── frontend/          # React application
├── backend/           # Node.js API server
├── telegram-bot/      # Telegram bot
└── README.md
```

## Development Notes
- Stock data is mock-generated for demo purposes
- Replace with real API (Alpha Vantage, Yahoo Finance) for production
- Implement proper error handling and validation
- Add more technical indicators as needed
- Scale database for production use