import React from 'react';

function RiskRewardDashboard({ stocks }) {
  return (
    <div className="risk-reward-dashboard">
      <h2>Risk/Reward Dashboard - Top Stocks</h2>
      <div style={{ overflowX: 'auto' }}>
        <table className="stocks-table">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Name</th>
              <th>Price</th>
              <th>Change %</th>
              <th>RSI</th>
              <th>Risk</th>
              <th>Reward</th>
            </tr>
          </thead>
          <tbody>
            {stocks.slice(0, 20).map((stock, index) => (
              <tr key={index}>
                <td><strong>{stock.symbol}</strong></td>
                <td>{stock.name}</td>
                <td>₹{stock.price.toFixed(2)}</td>
                <td style={{ color: stock.change > 0 ? '#2ed573' : '#ff4757' }}>
                  {stock.change > 0 ? '+' : ''}{stock.change.toFixed(2)}%
                </td>
                <td>{stock.rsi.toFixed(2)}</td>
                <td className={`risk-${stock.risk.toLowerCase()}`}>
                  {stock.risk}
                </td>
                <td className={`risk-${stock.reward.toLowerCase()}`}>
                  {stock.reward}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RiskRewardDashboard;