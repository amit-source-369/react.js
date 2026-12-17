import { useState, useRef, useEffect } from "react";
import { Search, ChevronDown } from "lucide-react";
import { getCurrencyInfo } from "../currencies";

export default function CurrencySelect({
  selected,
  onChange,
  label,
  currencies,
  disabled = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const info = getCurrencyInfo(selected);
  const flagUrl = `https://flagcdn.com/w40/${info.flag}.png`;

  // Filter currencies by code or name
  const filteredCurrencies = currencies.filter((code) => {
    const data = getCurrencyInfo(code);
    return (
      code.toLowerCase().includes(search.toLowerCase()) ||
      data.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
        {label}
      </label>
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 p-4 text-left font-medium text-slate-800 dark:text-slate-100 shadow-sm backdrop-blur-md transition-all hover:bg-slate-50 dark:hover:bg-slate-800/80 focus:border-indigo-500 dark:focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <div className="flex items-center gap-3">
          <img
            src={flagUrl}
            alt={info.name}
            onError={(e) => {
              e.target.style.display = "none";
            }}
            className="h-5 w-7 rounded-sm object-cover shadow-sm bg-slate-100 dark:bg-slate-800"
          />
          <div>
            <span className="text-lg font-bold">{selected}</span>
            <span className="ml-2 text-sm text-slate-500 dark:text-slate-400 hidden sm:inline">
              — {info.name}
            </span>
          </div>
        </div>
        <ChevronDown
          className={`h-5 w-5 text-slate-400 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-indigo-500" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 z-50 mt-2 w-full origin-top rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 shadow-xl ring-1 ring-black/5 dark:ring-white/5 backdrop-blur-lg animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="relative mb-2 flex items-center border-b border-slate-100 dark:border-slate-800 pb-2">
            <Search className="absolute left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search currency..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent py-2 pl-9 pr-4 text-sm text-slate-800 dark:text-slate-200 outline-none placeholder:text-slate-400 dark:placeholder:text-slate-600"
              autoFocus
            />
          </div>

          <ul className="max-h-60 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800">
            {filteredCurrencies.length > 0 ? (
              filteredCurrencies.map((code) => {
                const currencyInfo = getCurrencyInfo(code);
                const isSelected = code === selected;
                return (
                  <li key={code}>
                    <button
                      type="button"
                      onClick={() => {
                        onChange(code);
                        setIsOpen(false);
                        setSearch("");
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-all ${
                        isSelected
                          ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-semibold"
                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                      }`}
                    >
                      <img
                        src={`https://flagcdn.com/w40/${currencyInfo.flag}.png`}
                        alt={currencyInfo.name}
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                        className="h-4 w-6 rounded-xs object-cover shadow-sm bg-slate-100 dark:bg-slate-800"
                      />
                      <span className="font-bold">{code}</span>
                      <span className="text-slate-500 dark:text-slate-400 truncate">
                        {currencyInfo.name}
                      </span>
                    </button>
                  </li>
                );
              })
            ) : (
              <li className="px-3 py-4 text-center text-sm text-slate-400 dark:text-slate-600">
                No currency found
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
