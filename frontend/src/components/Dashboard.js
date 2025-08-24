import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StockChart from './StockChart';
import RiskRewardDashboard from './RiskRewardDashboard';

const API_BASE = 'http://localhost:5000/api';

function Dashboard({ onLogout }) {
  const [selectedStock, setSelectedStock] = useState('RELIANCE');
  const [stockData, setStockData] = useState(null);
  const [indicators, setIndicators] = useState(null);
  const [top500Stocks, setTop500Stocks] = useState([]);

  useEffect(() => {
    fetchStockData();
    fetchTop500();
  }, [selectedStock]);

  const fetchStockData = async () => {
    try {
      const response = await axios.get(`${API_BASE}/stock/${selectedStock}/indicators`);
      setStockData(response.data);
      setIndicators({
        rsi: response.data.rsi,
        ema10: response.data.ema10,
        ema20: response.data.ema20,
        ema50: response.data.ema50,
        ema200: response.data.ema200
      });
    } catch (error) {
      console.error('Error fetching stock data:', error);
    }
  };

  const fetchTop500 = async () => {
    try {
      const response = await axios.get(`${API_BASE}/stock/top500`);
      setTop500Stocks(response.data);
    } catch (error) {
      console.error('Error fetching top 500 stocks:', error);
    }
  };

  const stocks = ['RELIANCE', 'TCS', 'INFY', 'HDFC', 'ICICI', 'SBI', 'WIPRO', 'ONGC', 'ITC', 'LT'];

  return (
    <div className="dashboard">
      <div className="header">
        <h1>Daily Traders Dashboard</h1>
        <button className="btn" onClick={onLogout} style={{ width: 'auto', padding: '0.5rem 1rem' }}>
          Logout
        </button>
      </div>

      <div className="stock-selector">
        <select value={selectedStock} onChange={(e) => setSelectedStock(e.target.value)}>
          {stocks.map(stock => (
            <option key={stock} value={stock}>{stock}</option>
          ))}
        </select>
      </div>

      {stockData && (
        <>
          <div className="chart-container">
            <StockChart stockData={stockData} />
          </div>

          <div className="indicators-panel">
            <div className="indicator-card">
              <h3>RSI</h3>
              <div className="indicator-value">{indicators.rsi.toFixed(2)}</div>
            </div>
            <div className="indicator-card">
              <h3>EMA 10</h3>
              <div className="indicator-value">₹{indicators.ema10.toFixed(2)}</div>
            </div>
            <div className="indicator-card">
              <h3>EMA 20</h3>
              <div className="indicator-value">₹{indicators.ema20.toFixed(2)}</div>
            </div>
            <div className="indicator-card">
              <h3>EMA 50</h3>
              <div className="indicator-value">₹{indicators.ema50.toFixed(2)}</div>
            </div>
            <div className="indicator-card">
              <h3>EMA 200</h3>
              <div className="indicator-value">₹{indicators.ema200.toFixed(2)}</div>
            </div>
          </div>
        </>
      )}

      <RiskRewardDashboard stocks={top500Stocks} />
    </div>
  );
}

export default Dashboard;