import React, { useRef, useEffect } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend } from 'chart.js';
import { Chart } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend);

function StockChart({ stockData }) {
  const chartRef = useRef();

  const ohlcData = stockData.ohlc.slice(-50); // Last 50 candles
  const labels = ohlcData.map(candle => new Date(candle.date).toLocaleDateString());
  const prices = ohlcData.map(candle => candle.close);

  // Calculate EMAs for chart
  const calculateEMA = (prices, period) => {
    const k = 2 / (period + 1);
    let ema = prices[0];
    const result = [ema];
    
    for (let i = 1; i < prices.length; i++) {
      ema = prices[i] * k + ema * (1 - k);
      result.push(ema);
    }
    return result;
  };

  const ema10 = calculateEMA(prices, 10);
  const ema20 = calculateEMA(prices, 20);
  const ema50 = calculateEMA(prices, 50);
  const ema200 = calculateEMA(prices, 200);

  const data = {
    labels,
    datasets: [
      {
        label: 'Price',
        data: prices,
        borderColor: '#ffffff',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 2,
        type: 'line'
      },
      {
        label: 'EMA 10',
        data: ema10,
        borderColor: '#ff6b6b',
        borderWidth: 1,
        type: 'line',
        pointRadius: 0
      },
      {
        label: 'EMA 20',
        data: ema20,
        borderColor: '#4ecdc4',
        borderWidth: 1,
        type: 'line',
        pointRadius: 0
      },
      {
        label: 'EMA 50',
        data: ema50,
        borderColor: '#45b7d1',
        borderWidth: 1,
        type: 'line',
        pointRadius: 0
      },
      {
        label: 'EMA 200',
        data: ema200,
        borderColor: '#f9ca24',
        borderWidth: 2,
        type: 'line',
        pointRadius: 0
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#ffffff'
        }
      },
      title: {
        display: true,
        text: `${stockData.symbol} - Stock Chart with EMAs`,
        color: '#ffffff'
      }
    },
    scales: {
      x: {
        ticks: {
          color: '#ffffff'
        },
        grid: {
          color: '#333'
        }
      },
      y: {
        ticks: {
          color: '#ffffff'
        },
        grid: {
          color: '#333'
        }
      }
    },
    elements: {
      point: {
        radius: (context) => {
          // Highlight last candle
          return context.dataIndex === context.dataset.data.length - 1 ? 6 : 0;
        },
        backgroundColor: (context) => {
          return context.dataIndex === context.dataset.data.length - 1 ? '#ff4757' : 'transparent';
        }
      }
    }
  };

  return (
    <div style={{ height: '100%' }}>
      <Chart ref={chartRef} type="line" data={data} options={options} />
    </div>
  );
}

export default StockChart;