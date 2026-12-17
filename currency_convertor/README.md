# XChange Pro — Currency Converter

A fast, responsive React currency converter built with Vite and Tailwind CSS that converts world currencies using live exchange rates.

## Features

- **Real-Time Conversion:** Fetches live exchange rates via `https://open.er-api.com/v6/latest/`
- **Instant Swap & Search:** Select and swap between currencies with quick lookup
- **Trend Chart & Popular Pairs:** Interactive exchange rate chart and quick-select popular conversions
- **Watchlist:** Save and switch to favorite currency pairs
- **Dark / Light Mode:** Theme toggle persisted in `localStorage`

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4**
- **Lucide React** icons

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```

## Project Structure

```text
src/
├── components/
│   ├── CurrencySelect.jsx
│   ├── ExchangeChart.jsx
│   ├── PopularConversions.jsx
│   └── Watchlist.jsx
├── hooks/
│   └── useCurrencyInfo.js
├── App.jsx
├── currencies.js
├── index.css
└── main.jsx
```
