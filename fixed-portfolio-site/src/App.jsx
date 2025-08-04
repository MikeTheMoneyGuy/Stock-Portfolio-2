import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './styles.css';

const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSbIhWz6lA9NhcyxlcBInjShaxqYfX8SL_lDzH54bER2OYEmkQnhpUGkOofWTc6LZpQf-6rVrx4gOV9/pub?output=csv";

function App() {
  const [portfolio, setPortfolio] = useState([]);

  useEffect(() => {
    fetch(SHEET_CSV_URL)
      .then((res) => res.text())
      .then((csvText) => {
        const lines = csvText.trim().split("\n").slice(1);
        const data = lines.map((line) => {
          const [symbol, shares, price, value] = line.split(",");
          return {
            symbol,
            shares: parseFloat(shares),
            price: parseFloat(price),
            value: parseFloat(value),
          };
        });
        setPortfolio(data);
      });
  }, []);

  const totalValue = portfolio.reduce((sum, stock) => sum + stock.value, 0);

  const chartData = [
    { date: "Jul 1", value: 45000 },
    { date: "Jul 15", value: 47000 },
    { date: "Aug 1", value: 48000 },
  ];

  return (
    <div className="container">
      <h1>Michael Rosati's Portfolio</h1>
      <p>Investment creator sharing my live stock positions. Auto-updates from Google Sheets.</p>

      <div className="card">
        <h2>Current Portfolio</h2>
        <table>
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Shares</th>
              <th>Price</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            {portfolio.map((stock) => (
              <tr key={stock.symbol}>
                <td>{stock.symbol}</td>
                <td>{stock.shares}</td>
                <td>${stock.price}</td>
                <td>${stock.value.toLocaleString()}</td>
              </tr>
            ))}
            <tr className="bold">
              <td>Total</td>
              <td></td>
              <td></td>
              <td>${totalValue.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <h2>Portfolio Value Over Time</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#0070f3" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default App;
