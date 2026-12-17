import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, Info, Calendar } from "lucide-react";

export default function ExchangeChart({ base, target, currentRate }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [timeframe, setTimeframe] = useState(14); // 7, 14, 30 days
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [isSimulated, setIsSimulated] = useState(false);

  useEffect(() => {
    let active = true;
    async function fetchHistoricalData() {
      setLoading(true);
      setError(false);
      
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(endDate.getDate() - timeframe);

      const formatDate = (date) => date.toISOString().split("T")[0];
      const startStr = formatDate(startDate);
      const endStr = formatDate(endDate);

      // List of currencies Frankfurter supports
      const frankfurterCurrencies = [
        "USD", "EUR", "JPY", "BGN", "CZK", "DKK", "GBP", "HUF", "PLN", "RON",
        "SEK", "CHF", "ISK", "NOK", "TRY", "AUD", "BRL", "CAD", "CNY", "HKD",
        "IDR", "ILS", "INR", "KRW", "MXN", "MYR", "NZD", "PHP", "SGD", "THB",
        "ZAR"
      ];

      // If both currencies are supported by Frankfurter, we can fetch real historical data
      if (frankfurterCurrencies.includes(base) && frankfurterCurrencies.includes(target) && base !== target) {
        try {
          const url = `https://api.frankfurter.app/${startStr}..${endStr}?from=${base}&to=${target}`;
          const response = await fetch(url);
          if (!response.ok) throw new Error("Failed to fetch historical rates");
          
          const result = await response.json();
          if (result.rates && active) {
            const chartPoints = Object.entries(result.rates).map(([date, ratesObj]) => ({
              date,
              rate: ratesObj[target],
              displayDate: new Date(date).toLocaleDateString(undefined, { month: "short", day: "numeric" })
            }));
            
            // Sort by date just in case
            chartPoints.sort((a, b) => new Date(a.date) - new Date(b.date));
            setData(chartPoints);
            setIsSimulated(false);
            setLoading(false);
            return;
          }
        } catch (err) {
          console.warn("Frankfurter API error, falling back to simulation:", err);
        }
      }

      // Fallback: Generate simulation data based on currentRate
      if (active) {
        const points = [];
        let runningRate = currentRate;
        const seed = base.charCodeAt(0) + target.charCodeAt(0);
        
        // Pseudo-random number generator for consistent trends based on seed
        let randVal = seed;
        const customRandom = () => {
          const x = Math.sin(randVal++) * 10000;
          return x - Math.floor(x);
        };

        // Determine general trend (upward, downward, or sideways)
        const trend = (customRandom() - 0.5) * 0.003; 

        for (let i = timeframe; i >= 0; i--) {
          const d = new Date();
          d.setDate(endDate.getDate() - i);
          
          // Generate a random walk centered around the current rate
          // Daily fluctuation: -0.8% to +0.8%
          const dailyFluctuation = (customRandom() - 0.5) * 0.016;
          // Apply trend
          const dayFactor = 1 + trend * (timeframe - i) + dailyFluctuation;
          const calculatedRate = currentRate * dayFactor;

          points.push({
            date: formatDate(d),
            rate: calculatedRate,
            displayDate: d.toLocaleDateString(undefined, { month: "short", day: "numeric" })
          });
        }
        
        // Force the last point to equal the exact currentRate for accuracy
        if (points.length > 0) {
          points[points.length - 1].rate = currentRate;
        }

        setData(points);
        setIsSimulated(true);
        setLoading(false);
      }
    }

    fetchHistoricalData();
    return () => {
      active = false;
    };
  }, [base, target, timeframe, currentRate]);

  if (loading) {
    return (
      <div className="flex h-72 w-full flex-col items-center justify-center rounded-3xl border border-slate-100 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 p-6 shadow-sm backdrop-blur-md">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500/20 border-t-indigo-600"></div>
        <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">Loading chart data...</p>
      </div>
    );
  }

  // Calculate stats
  const rates = data.map((d) => d.rate);
  const maxVal = Math.max(...rates);
  const minVal = Math.min(...rates);
  const valRange = maxVal - minVal || 1;
  const startRate = rates[0] || 0;
  const endRate = rates[rates.length - 1] || 0;
  const percentageChange = startRate ? ((endRate - startRate) / startRate) * 100 : 0;
  const isUp = percentageChange >= 0;

  // Chart coordinates
  const svgWidth = 600;
  const svgHeight = 220;
  const paddingX = 40;
  const paddingY = 30;
  const chartWidth = svgWidth - paddingX * 2;
  const chartHeight = svgHeight - paddingY * 2;

  const points = data.map((d, index) => {
    const x = paddingX + (index / (data.length - 1)) * chartWidth;
    // Scale rate to chartHeight
    const y = paddingY + chartHeight - ((d.rate - minVal) / valRange) * chartHeight;
    return { ...d, x, y };
  });

  // Construct SVG Path strings
  let linePath = "";
  let areaPath = "";

  if (points.length > 0) {
    linePath = `M ${points[0].x} ${points[0].y} ` + points.slice(1).map((p) => `L ${p.x} ${p.y}`).join(" ");
    areaPath = `${linePath} L ${points[points.length - 1].x} ${paddingY + chartHeight} L ${points[0].x} ${paddingY + chartHeight} Z`;
  }

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 p-6 shadow-xl backdrop-blur-md transition-all hover:shadow-2xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              Exchange Rate Trend
            </h3>
            <span className="rounded-full bg-indigo-50 dark:bg-indigo-950/40 px-2.5 py-0.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              {base} / {target}
            </span>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {currentRate.toFixed(4)}
            </span>
            <div className={`flex items-center gap-0.5 text-sm font-bold ${isUp ? "text-emerald-500" : "text-rose-500"}`}>
              {isUp ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
              <span>{isUp ? "+" : ""}{percentageChange.toFixed(2)}%</span>
            </div>
            <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
              (last {timeframe} days)
            </span>
          </div>
        </div>

        {/* Timeframe Selectors */}
        <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 self-start sm:self-center">
          {[7, 14, 30].map((t) => (
            <button
              key={t}
              onClick={() => setTimeframe(t)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
                timeframe === t
                  ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              {t}D
            </button>
          ))}
        </div>
      </div>

      {/* SVG Chart */}
      <div className="relative mt-6">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full overflow-visible"
          onMouseLeave={() => setHoveredPoint(null)}
        >
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={isUp ? "#10b981" : "#6366f1"}
                stopOpacity="0.25"
              />
              <stop
                offset="100%"
                stopColor={isUp ? "#10b981" : "#6366f1"}
                stopOpacity="0.0"
              />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Grid lines */}
          <line
            x1={paddingX}
            y1={paddingY}
            x2={svgWidth - paddingX}
            y2={paddingY}
            className="stroke-slate-100 dark:stroke-slate-800/50"
            strokeDasharray="4 4"
          />
          <line
            x1={paddingX}
            y1={paddingY + chartHeight / 2}
            x2={svgWidth - paddingX}
            y2={paddingY + chartHeight / 2}
            className="stroke-slate-100 dark:stroke-slate-800/50"
            strokeDasharray="4 4"
          />
          <line
            x1={paddingX}
            y1={paddingY + chartHeight}
            x2={svgWidth - paddingX}
            y2={paddingY + chartHeight}
            className="stroke-slate-200 dark:stroke-slate-800"
          />

          {/* Chart Paths */}
          {points.length > 0 && (
            <>
              {/* Gradient Area Fill */}
              <path d={areaPath} fill="url(#chartGradient)" />

              {/* Glowing Line */}
              <path
                d={linePath}
                fill="none"
                stroke={isUp ? "#10b981" : "#6366f1"}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#glow)"
              />

              {/* Data points hover guides */}
              {points.map((p, i) => (
                <rect
                  key={i}
                  x={p.x - chartWidth / (points.length * 2)}
                  y={paddingY}
                  width={chartWidth / (points.length - 1)}
                  height={chartHeight}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredPoint(p)}
                />
              ))}

              {/* Hover Dot */}
              {hoveredPoint && (
                <>
                  <line
                    x1={hoveredPoint.x}
                    y1={paddingY}
                    x2={hoveredPoint.x}
                    y2={paddingY + chartHeight}
                    className="stroke-slate-300 dark:stroke-slate-700"
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx={hoveredPoint.x}
                    cy={hoveredPoint.y}
                    r="6"
                    fill={isUp ? "#10b981" : "#6366f1"}
                    className="stroke-white dark:stroke-slate-900"
                    strokeWidth="2.5"
                  />
                </>
              )}
            </>
          )}

          {/* Y Axis Labels (Min / Max rates) */}
          <text
            x={paddingX - 8}
            y={paddingY + 4}
            className="fill-slate-400 text-[10px] font-bold text-right"
            textAnchor="end"
          >
            {maxVal.toFixed(4)}
          </text>
          <text
            x={paddingX - 8}
            y={paddingY + chartHeight + 4}
            className="fill-slate-400 text-[10px] font-bold text-right"
            textAnchor="end"
          >
            {minVal.toFixed(4)}
          </text>

          {/* X Axis Labels (Dates) */}
          {points.length > 0 && (
            <>
              <text
                x={points[0].x}
                y={svgHeight - 10}
                className="fill-slate-400 text-[10px] font-bold"
                textAnchor="start"
              >
                {points[0].displayDate}
              </text>
              <text
                x={points[Math.floor(points.length / 2)].x}
                y={svgHeight - 10}
                className="fill-slate-400 text-[10px] font-bold"
                textAnchor="middle"
              >
                {points[Math.floor(points.length / 2)].displayDate}
              </text>
              <text
                x={points[points.length - 1].x}
                y={svgHeight - 10}
                className="fill-slate-400 text-[10px] font-bold"
                textAnchor="end"
              >
                {points[points.length - 1].displayDate}
              </text>
            </>
          )}
        </svg>

        {/* Hover Tooltip Overlay */}
        {hoveredPoint && (
          <div
            className="absolute rounded-xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 px-3 py-2 text-xs shadow-lg backdrop-blur-sm pointer-events-none transition-all duration-75"
            style={{
              left: `${(hoveredPoint.x / svgWidth) * 100}%`,
              top: `${(hoveredPoint.y / svgHeight) * 100 - 25}%`,
              transform: "translate(-50%, -100%)",
            }}
          >
            <div className="font-bold text-slate-800 dark:text-slate-200">
              {hoveredPoint.rate.toFixed(4)} {target}
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {hoveredPoint.displayDate}
            </div>
          </div>
        )}
      </div>

      {/* Info indicator */}
      <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 dark:bg-slate-800/40 px-3.5 py-2.5 text-xs text-slate-500 dark:text-slate-400 border border-slate-100 dark:border-slate-800/60">
        <div className="flex items-center gap-1.5">
          <Info className="h-3.5 w-3.5 text-indigo-500" />
          <span>
            {isSimulated
              ? "Showing simulated currency trends for illustrative purposes."
              : "Live exchange rates sourced from Frankfurter API."}
          </span>
        </div>
      </div>
    </div>
  );
}
