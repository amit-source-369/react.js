import { getCurrencyInfo } from "../currencies";

export default function PopularConversions({ base, rates, onSelectTarget }) {
  // A list of major target currencies to display
  const majorCurrencies = ["USD", "EUR", "GBP", "INR", "JPY", "CAD", "AUD", "AED", "CHF", "CNY"];
  
  // Filter out the base currency
  const targetCurrencies = majorCurrencies.filter((c) => c !== base).slice(0, 8);

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 p-6 shadow-xl backdrop-blur-md transition-all hover:shadow-2xl">
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-1">
        Popular Conversions
      </h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-5 font-medium">
        Quick rates for 1 {base} to major global currencies. Click to convert.
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {targetCurrencies.map((code) => {
          const info = getCurrencyInfo(code);
          
          // Calculate rate from base to code
          // Since our rates are based on USD (rates[base] is USD->base, rates[code] is USD->code)
          // 1 base = rates[code] / rates[base]
          let rate = 0;
          if (rates && rates[base] && rates[code]) {
            rate = rates[code] / rates[base];
          }

          return (
            <button
              key={code}
              type="button"
              onClick={() => onSelectTarget(code)}
              className="flex items-center justify-between rounded-2xl border border-slate-100 dark:border-slate-800/80 bg-white/30 dark:bg-slate-900/30 p-4 text-left transition-all hover:-translate-y-0.5 hover:bg-white dark:hover:bg-slate-800/60 hover:shadow-md hover:border-indigo-100 dark:hover:border-indigo-950 group"
            >
              <div className="flex items-center gap-3">
                <img
                  src={`https://flagcdn.com/w40/${info.flag}.png`}
                  alt={info.name}
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                  className="h-5 w-7 rounded-sm object-cover shadow-sm bg-slate-100 dark:bg-slate-800"
                />
                <div>
                  <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <span>1 {base}</span>
                    <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">→</span>
                    <span className="text-indigo-600 dark:text-indigo-400 group-hover:underline">{code}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-[140px]">
                    {info.name}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-extrabold text-slate-900 dark:text-white">
                  {rate ? rate.toFixed(4) : "—"}
                </div>
                <div className="text-[10px] font-semibold text-indigo-500 dark:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  Convert Now
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
