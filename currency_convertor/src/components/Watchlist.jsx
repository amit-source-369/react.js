import { useState } from "react";
import { Plus, X, Star, RefreshCw } from "lucide-react";
import { getCurrencyInfo } from "../currencies";

export default function Watchlist({ rates, onSelectPair }) {
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem("currency_watchlist");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    // Default watchlist items
    return [
      { base: "USD", target: "EUR" },
      { base: "GBP", target: "USD" },
      { base: "USD", target: "INR" },
    ];
  });

  const [newBase, setNewBase] = useState("USD");
  const [newTarget, setNewTarget] = useState("EUR");
  const [isAdding, setIsAdding] = useState(false);

  const saveWatchlist = (items) => {
    setWatchlist(items);
    localStorage.setItem("currency_watchlist", JSON.stringify(items));
  };

  const addPair = () => {
    if (newBase === newTarget) return;
    
    // Check if pair already exists
    const exists = watchlist.some(
      (item) => item.base === newBase && item.target === newTarget
    );
    
    if (!exists) {
      const updated = [...watchlist, { base: newBase, target: newTarget }];
      saveWatchlist(updated);
    }
    setIsAdding(false);
  };

  const removePair = (e, index) => {
    e.stopPropagation(); // Prevent loading the pair when deleting
    const updated = watchlist.filter((_, i) => i !== index);
    saveWatchlist(updated);
  };

  const availableCurrencies = Object.keys(rates || {});

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 p-6 shadow-xl backdrop-blur-md transition-all hover:shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Star className="h-5 w-5 text-amber-500 fill-amber-500" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            My Watchlist
          </h3>
        </div>
        {!isAdding && (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-1 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 px-3 py-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-950/80 transition-all"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Pair
          </button>
        )}
      </div>

      {isAdding && (
        <div className="mb-4 rounded-2xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/30 p-4 animate-in fade-in slide-in-from-top-1 duration-150">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Base
              </label>
              <select
                value={newBase}
                onChange={(e) => setNewBase(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                {availableCurrencies.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Target
              </label>
              <select
                value={newTarget}
                onChange={(e) => setNewTarget(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                {availableCurrencies.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={addPair}
                disabled={newBase === newTarget}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white shadow-md hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 text-sm font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {watchlist.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {watchlist.map((item, index) => {
            const baseInfo = getCurrencyInfo(item.base);
            const targetInfo = getCurrencyInfo(item.target);

            // Compute conversion rate
            let rate = 0;
            if (rates && rates[item.base] && rates[item.target]) {
              rate = rates[item.target] / rates[item.base];
            }

            return (
              <div
                key={index}
                onClick={() => onSelectPair(item.base, item.target)}
                className="relative flex flex-col justify-between rounded-2xl border border-slate-100 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/40 p-4 text-left cursor-pointer transition-all hover:-translate-y-0.5 hover:bg-white dark:hover:bg-slate-800/80 hover:shadow-md hover:border-indigo-100 dark:hover:border-indigo-950 group"
              >
                <button
                  type="button"
                  onClick={(e) => removePair(e, index)}
                  className="absolute right-2 top-2 rounded-lg p-1 text-slate-400 opacity-0 group-hover:opacity-100 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200 transition-all"
                >
                  <X className="h-3 w-3" />
                </button>

                <div className="flex items-center gap-1.5 mb-2">
                  <span className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                    {item.base}
                  </span>
                  <span className="text-slate-400 text-xs">/</span>
                  <span className="font-bold text-slate-600 dark:text-slate-400 text-sm">
                    {item.target}
                  </span>
                </div>

                <div className="mt-1">
                  <div className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {rate ? rate.toFixed(4) : "—"}
                  </div>
                  <div className="text-[9px] text-slate-400 dark:text-slate-500 font-medium truncate">
                    1 {baseInfo.symbol} = {rate ? rate.toFixed(2) : "—"} {targetInfo.symbol}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 p-6 text-center text-slate-400 dark:text-slate-600">
          <Star className="h-6 w-6 mx-auto mb-2 text-slate-300 dark:text-slate-700" />
          <p className="text-xs font-medium">Your watchlist is empty.</p>
          <button
            onClick={() => setIsAdding(true)}
            className="mt-2 text-xs font-bold text-indigo-500 hover:underline"
          >
            Add your first pair
          </button>
        </div>
      )}
    </div>
  );
}
