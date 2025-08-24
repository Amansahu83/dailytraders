const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');

// Replace with your bot token from @BotFather
const token = 'YOUR_BOT_TOKEN';
const bot = new TelegramBot(token, { polling: true });

const API_BASE = 'http://localhost:5000/api';

// Mock login for bot (in production, implement proper auth)
let authToken = null;

const loginBot = async () => {
  try {
    const response = await axios.post(`${API_BASE}/login`, {
      email: 'bot@dailytraders.com',
      password: 'botpassword'
    });
    authToken = response.data.token;
  } catch (error) {
    console.log('Bot login failed, using mock data');
  }
};

const getStockAlert = async (symbol) => {
  try {
    const headers = authToken ? { Authorization: `Bearer ${authToken}` } : {};
    const response = await axios.get(`${API_BASE}/stock/${symbol}/indicators`, { headers });
    const data = response.data;
    
    const lastPrice = data.ohlc[data.ohlc.length - 1].close;
    const volume = data.ohlc[data.ohlc.length - 1].volume;
    
    let alert = `📊 *${symbol} Alert*\n\n`;
    alert += `💰 Price: ₹${lastPrice.toFixed(2)}\n`;
    alert += `📈 RSI: ${data.rsi.toFixed(2)}\n`;
    alert += `📊 Volume: ${volume.toLocaleString()}\n\n`;
    
    // Check for EMA breakouts
    if (lastPrice > data.ema200) {
      alert += `🚀 *BULLISH SIGNAL*: Price above 200 EMA!\n`;
    }
    
    if (data.rsi > 70) {
      alert += `⚠️ *OVERBOUGHT*: RSI above 70\n`;
    } else if (data.rsi < 30) {
      alert += `💡 *OVERSOLD*: RSI below 30\n`;
    }
    
    if (volume > 500000) {
      alert += `📈 *HIGH VOLUME*: Strong momentum!\n`;
    }
    
    return alert;
  } catch (error) {
    return `❌ Error fetching data for ${symbol}`;
  }
};

// Bot commands
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, `
🤖 *Welcome to Daily Traders Bot!*

Available commands:
/alert <SYMBOL> - Get stock alert
/top - Get top performing stocks
/help - Show this help

Example: /alert RELIANCE
  `, { parse_mode: 'Markdown' });
});

bot.onText(/\/alert (.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const symbol = match[1].toUpperCase();
  
  bot.sendMessage(chatId, '⏳ Fetching stock data...');
  
  const alert = await getStockAlert(symbol);
  bot.sendMessage(chatId, alert, { parse_mode: 'Markdown' });
});

bot.onText(/\/top/, async (msg) => {
  const chatId = msg.chat.id;
  
  try {
    const headers = authToken ? { Authorization: `Bearer ${authToken}` } : {};
    const response = await axios.get(`${API_BASE}/stock/top500`, { headers });
    const stocks = response.data.slice(0, 5);
    
    let message = '🏆 *Top 5 Stocks Today*\n\n';
    stocks.forEach((stock, index) => {
      const changeIcon = stock.change > 0 ? '📈' : '📉';
      message += `${index + 1}. *${stock.symbol}*\n`;
      message += `   ₹${stock.price.toFixed(2)} ${changeIcon} ${stock.change.toFixed(2)}%\n`;
      message += `   Risk: ${stock.risk} | Reward: ${stock.reward}\n\n`;
    });
    
    bot.sendMessage(chatId, message, { parse_mode: 'Markdown' });
  } catch (error) {
    bot.sendMessage(chatId, '❌ Error fetching top stocks');
  }
});

bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, `
📚 *Daily Traders Bot Help*

Commands:
• /alert <SYMBOL> - Get detailed stock analysis
• /top - View top 5 performing stocks
• /help - Show this help message

Features:
• Real-time stock alerts
• RSI and EMA analysis
• Volume and momentum indicators
• Risk/reward assessment

Example alerts:
• "SBI breaks 200 EMA with volume – bullish signal!"
• "RELIANCE RSI oversold – potential buying opportunity!"
  `, { parse_mode: 'Markdown' });
});

// Auto alerts (runs every hour)
setInterval(async () => {
  const symbols = ['RELIANCE', 'TCS', 'INFY'];
  
  for (const symbol of symbols) {
    try {
      const headers = authToken ? { Authorization: `Bearer ${authToken}` } : {};
      const response = await axios.get(`${API_BASE}/stock/${symbol}/indicators`, { headers });
      const data = response.data;
      
      const lastPrice = data.ohlc[data.ohlc.length - 1].close;
      const volume = data.ohlc[data.ohlc.length - 1].volume;
      
      // Check for significant events
      if (lastPrice > data.ema200 && volume > 800000) {
        const alert = `🚨 *BREAKOUT ALERT*\n\n${symbol} breaks 200 EMA with high volume – bullish signal! 🚀\n\nPrice: ₹${lastPrice.toFixed(2)}\nVolume: ${volume.toLocaleString()}`;
        
        // Send to all subscribers (implement subscriber management)
        console.log('Auto Alert:', alert);
      }
    } catch (error) {
      console.log('Auto alert error:', error.message);
    }
  }
}, 3600000); // 1 hour

loginBot();

console.log('Telegram bot started...');