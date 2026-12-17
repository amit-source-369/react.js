import { useState, useEffect } from "react";
import {
  ArrowRightLeft,
  Coins,
  Sun,
  Moon,
  Sparkles,
  RefreshCw,
  Info
} from "lucide-react";
import { getCurrencyInfo } from "./currencies";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import CurrencySelect from "./components/CurrencySelect";
import ExchangeChart from "./components/ExchangeChart";
import PopularConversions from "./components/PopularConversions";
import Watchlist from "./components/Watchlist";

export default function App() {
  // Converter inputs
  const [amount, setAmount] = useState(1);
  const [baseCurrency, setBaseCurrency] = useState("USD");
  const [targetCurrency, setTargetCurrency] = useState("EUR");
  
  // Custom hook usage
  const rates = useCurrencyInfo(baseCurrency);
  
  // Derive list of currencies and rates details
  const currenciesList = Object.keys(rates).sort();
  const rateInfo = rates[targetCurrency] || null;
  const result = rateInfo !== null ? amount * rateInfo : null;
  
  // Loading status
  const loading = currenciesList.length === 0;

  // Theme state (default to dark mode)
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme_mode");
    return saved ? saved === "dark" : true;
  });

  // Apply theme class to document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme_mode", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme_mode", "light");
    }
  }, [darkMode]);

  // Swap currencies
  const swapCurrencies = () => {
    setBaseCurrency(targetCurrency);
    setTargetCurrency(baseCurrency);
  };

  const handleWatchlistPairSelect = (base, target) => {
    setBaseCurrency(base);
    setTargetCurrency(target);
  };

  const baseSymbol = getCurrencyInfo(baseCurrency).symbol;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      
      {/* Background Decorative Blur Gradients */}
      <div className="absolute top-[-20%] left-[-10%] h-[600px] w-[600px] rounded-full bg-indigo-500/10 dark:bg-indigo-500/5 blur-[120px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-[20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-emerald-500/10 dark:bg-emerald-500/5 blur-[120px] pointer-events-none animate-pulse-slow-reverse"></div>

      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/85 bg-white/70 dark:bg-slate-950/70 shadow-sm backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-400 text-white shadow-lg shadow-indigo-500/25">
              <Coins className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-500 dark:from-indigo-400 dark:to-emerald-400 bg-clip-text text-transparent">
                XChange Pro
              </h1>
              <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Smart Currency Platform
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Force Reload rates */}
            <button
              onClick={() => {
                // Reload by resetting baseCurrency briefly to force hook rerun or window reload
                window.location.reload();
              }}
              title="Force reload app"
              className="rounded-xl border border-slate-200 dark:border-slate-800 p-2.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all focus:outline-none"
            >
              <RefreshCw className="h-5 w-5 text-slate-500 hover:text-indigo-500" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="rounded-xl border border-slate-200 dark:border-slate-800 p-2.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all focus:outline-none cursor-pointer"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-indigo-600" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* Left / Top - Main Converter (8 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            
            {/* Converter Card */}
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 p-6 shadow-xl backdrop-blur-md transition-all hover:shadow-2xl">
              
              {/* Card Header */}
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-indigo-500" />
                    Currency Converter
                  </h2>
                  <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                    Enter amount and select currencies for an instant quote
                  </p>
                </div>
                {!loading && (
                  <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800/80 rounded-lg px-2 py-1 self-start sm:self-center">
                    Rates: Today
                  </span>
                )}
              </div>

              {loading ? (
                <div className="flex h-64 items-center justify-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500/20 border-t-indigo-600"></div>
                    <span className="text-sm font-semibold text-slate-400">Fetching live rates...</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {/* Amount Field */}
                  <div>
                    <label
                      htmlFor="amount-input"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2"
                    >
                      Amount to Convert
                    </label>
                    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 shadow-inner focus-within:border-indigo-500 dark:focus-within:border-indigo-400 transition-colors">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                        <span className="text-xl font-bold text-slate-400 dark:text-slate-600">
                          {baseSymbol}
                        </span>
                      </div>
                      <input
                        id="amount-input"
                        type="number"
                        min="0"
                        placeholder="1.00"
                        value={amount === 0 ? "" : amount}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value);
                          setAmount(isNaN(val) ? 0 : val);
                        }}
                        className="block w-full bg-transparent py-4 pl-10 pr-4 text-2xl font-extrabold text-slate-900 dark:text-white outline-none"
                      />
                    </div>
                  </div>

                  {/* Currency Selectors & Swap */}
                  <div className="flex flex-col items-center gap-4 sm:flex-row">
                    <div className="w-full sm:flex-1">
                      <CurrencySelect
                        label="From"
                        selected={baseCurrency}
                        onChange={setBaseCurrency}
                        currencies={currenciesList}
                        disabled={loading}
                      />
                    </div>

                    {/* Swap Button */}
                    <div className="relative pt-6 sm:pt-6">
                      <button
                        type="button"
                        onClick={swapCurrencies}
                        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-indigo-500 shadow-md transition-all hover:bg-indigo-500 hover:text-white hover:scale-110 active:scale-95 focus:outline-none cursor-pointer"
                        title="Swap currencies"
                      >
                        <ArrowRightLeft className="h-5 w-5 rotate-90 sm:rotate-0" />
                      </button>
                    </div>

                    <div className="w-full sm:flex-1">
                      <CurrencySelect
                        label="To"
                        selected={targetCurrency}
                        onChange={setTargetCurrency}
                        currencies={currenciesList}
                        disabled={loading}
                      />
                    </div>
                  </div>

                  {/* Result Box */}
                  {result !== null && (
                    <div className="mt-4 overflow-hidden rounded-2xl border border-indigo-100 dark:border-indigo-950/60 bg-gradient-to-br from-indigo-50/50 to-white dark:from-indigo-950/20 dark:to-slate-900/60 p-6 shadow-inner animate-in fade-in zoom-in-95 duration-200">
                      <div className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                        {amount.toLocaleString(undefined, { maximumFractionDigits: 4 })} {baseCurrency} =
                      </div>
                      <div className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight sm:text-4xl">
                        {result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })} {targetCurrency}
                      </div>
                      
                      {/* Formula stats */}
                      <div className="mt-4 border-t border-slate-100 dark:border-slate-800/80 pt-4 flex flex-col gap-1.5 text-xs font-semibold text-slate-400 dark:text-slate-500">
                        <div className="flex justify-between">
                          <span>Exchange Rate:</span>
                          <span className="text-slate-700 dark:text-slate-300 font-bold">
                            1 {baseCurrency} = {rateInfo?.toFixed(6)} {targetCurrency}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Inverse Rate:</span>
                          <span className="text-slate-700 dark:text-slate-300 font-bold">
                            1 {targetCurrency} = {(1 / rateInfo)?.toFixed(6)} {baseCurrency}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* SVG Trend Chart */}
            {!loading && rateInfo !== null && (
              <ExchangeChart
                base={baseCurrency}
                target={targetCurrency}
                currentRate={rateInfo}
              />
            )}
          </div>

          {/* Right - Side widgets (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* Watchlist */}
            {!loading && (
              <Watchlist
                rates={rates}
                onSelectPair={handleWatchlistPairSelect}
              />
            )}

            {/* Popular Conversions */}
            {!loading && (
              <PopularConversions
                base={baseCurrency}
                rates={rates}
                onSelectTarget={setTargetCurrency}
              />
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-200/80 dark:border-slate-800/80 bg-white/40 dark:bg-slate-950/40 py-8 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2 text-slate-400 dark:text-slate-600 text-sm font-semibold">
            <Coins className="h-4 w-4" />
            <span>XChange Pro &copy; {new Date().getFullYear()}</span>
          </div>
          <p className="mt-1 text-xs text-slate-400 dark:text-slate-600 font-medium">
            Real-time rates provided by open.er-api.com. Frankfurter API for historical charts.
          </p>
        </div>
      </footer>
    </div>
  );
}
