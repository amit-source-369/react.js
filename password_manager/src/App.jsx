

import { useState, useEffect, useCallback, useRef } from "react";

function App() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [excludeSimilar, setExcludeSimilar] = useState(false); // e.g. i, l, 1, L, o, 0, O

  const [showPassword, setShowPassword] = useState(true);
  const [isCopied, setIsCopied] = useState(false);
  const [isHistoryCopied, setIsHistoryCopied] = useState(null); // stores index of copied history item
  const [history, setHistory] = useState([]);
  const [isRotating, setIsRotating] = useState(false);

  // Generate password function
  const generatePassword = useCallback(() => {
    let charTypes = [];
    
    let uppercasePool = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let lowercasePool = "abcdefghijklmnopqrstuvwxyz";
    let numbersPool = "0123456789";
    let symbolsPool = "!@#$%^&*()_+-=[]{}|;:',.<>?/";

    if (excludeSimilar) {
      // Remove i, l, 1, I, o, 0, O, |, L, etc.
      uppercasePool = uppercasePool.replace(/[ILO]/g, "");
      lowercasePool = lowercasePool.replace(/[ilo]/g, "");
      numbersPool = numbersPool.replace(/[01]/g, "");
      symbolsPool = symbolsPool.replace(/[|]/g, "");
    }

    if (includeUppercase) charTypes.push({ chars: uppercasePool });
    if (includeLowercase) charTypes.push({ chars: lowercasePool });
    if (includeNumbers) charTypes.push({ chars: numbersPool });
    if (includeSymbols) charTypes.push({ chars: symbolsPool });

    if (charTypes.length === 0) {
      setPassword("");
      return;
    }

    let generated = [];
    
    // 1. Guarantee at least one character from each selected checkbox (if length allows)
    charTypes.forEach(type => {
      if (type.chars.length > 0) {
        const randChar = type.chars[Math.floor(Math.random() * type.chars.length)];
        generated.push(randChar);
      }
    });

    // If checkboxes are checked but empty pool (highly unlikely), stop
    const allChars = charTypes.map(t => t.chars).join("");
    if (allChars.length === 0) {
      setPassword("");
      return;
    }

    // 2. Fill the rest of the password length
    for (let i = generated.length; i < length; i++) {
      const randChar = allChars[Math.floor(Math.random() * allChars.length)];
      generated.push(randChar);
    }

    // 3. Shuffle generated array to avoid prefix patterns
    for (let i = generated.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [generated[i], generated[j]] = [generated[j], generated[i]];
    }

    const finalPassword = generated.join("").substring(0, length);
    setPassword(finalPassword);

    // Save to history (avoid duplicates, keep top 5)
    setHistory(prev => {
      const filtered = prev.filter(p => p !== finalPassword);
      const updated = [finalPassword, ...filtered].slice(0, 5);
      localStorage.setItem("passvault_history", JSON.stringify(updated));
      return updated;
    });
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols, excludeSimilar]);

  // Handle password regeneration with spinning animation
  const handleRegenerate = () => {
    setIsRotating(true);
    generatePassword();
    setTimeout(() => setIsRotating(false), 600);
  };

  // Copy standard password to clipboard
  const copyToClipboard = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Copy specific item from history
  const copyHistoryItem = (pass, index) => {
    navigator.clipboard.writeText(pass);
    setIsHistoryCopied(index);
    setTimeout(() => setIsHistoryCopied(null), 2000);
  };

  // Initial load
  useEffect(() => {
    // Load history from localStorage
    const saved = localStorage.getItem("passvault_history");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Error reading password history", e);
      }
    }
    generatePassword();
  }, []);

  // Recalculate password when parameters change
  useEffect(() => {
    generatePassword();
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols, excludeSimilar]);

  // Calculate entropy and strength rating
  const getStrengthInfo = () => {
    if (!password) return { label: "None", score: 0, color: "bg-gray-700", text: "text-gray-400", desc: "Select options to generate a password." };

    let poolSize = 0;
    if (/[a-z]/.test(password)) poolSize += 26;
    if (/[A-Z]/.test(password)) poolSize += 26;
    if (/[0-9]/.test(password)) poolSize += 10;
    if (/[^a-zA-Z0-9]/.test(password)) poolSize += 28;

    if (poolSize === 0) return { label: "Weak", score: 10, color: "bg-red-500", text: "text-red-500", desc: "Easily cracked. Add more character types." };

    const entropy = password.length * Math.log2(poolSize);

    if (entropy < 35) {
      return { label: "Weak", score: 25, color: "bg-red-500", text: "text-red-400", desc: "Easily cracked. Add more length and variety." };
    } else if (entropy < 55) {
      return { label: "Medium", score: 50, color: "bg-amber-500", text: "text-amber-400", desc: "Fairly secure. Good for basic online accounts." };
    } else if (entropy < 75) {
      return { label: "Strong", score: 75, color: "bg-emerald-500", text: "text-emerald-400", desc: "Very secure. Excellent defense against hacking." };
    } else {
      return { label: "Ultimate", score: 100, color: "bg-indigo-500", text: "text-indigo-400", desc: "Military-grade. Best choice for critical data." };
    }
  };

  const strengthInfo = getStrengthInfo();

  return (
    <div className="mesh-gradient min-h-screen w-full relative flex items-center justify-center p-4 md:p-8 overflow-hidden select-none">
      {/* Dynamic ambient background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-purple-500/10 blur-[130px] pointer-events-none animate-pulse" style={{ animationDuration: '6s' }}></div>

      <div className="w-full max-w-xl glass-panel rounded-3xl p-6 md:p-8 relative z-10">
        
        {/* Header */}
        <header className="flex flex-col items-center mb-8 text-center">
          <div className="relative mb-3 group">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 blur opacity-60 group-hover:opacity-100 transition duration-500"></div>
            <div className="relative bg-[#0d1222] p-3 rounded-full border border-white/10 text-indigo-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-all duration-300 ${password ? 'scale-110' : ''}`}>
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-gray-100 to-gray-400 bg-clip-text text-transparent">
            PassVault
          </h1>
          <p className="text-xs md:text-sm text-gray-400 mt-1.5 font-medium tracking-wide">
            ADVANCED SECURE PASSWORD ENGINE
          </p>
        </header>

        {/* Password Output Container */}
        <section className="space-y-3 mb-6">
          <div className="relative bg-slate-900/60 border border-white/8 rounded-2xl p-4 flex items-center justify-between transition-all duration-300 hover:border-indigo-500/30 group">
            <input
              type={showPassword ? "text" : "password"}
              readOnly
              value={password || "Select options below"}
              className={`w-full font-mono text-lg md:text-2xl text-left bg-transparent border-none outline-none pr-28 select-all tracking-wider ${
                password ? 'text-indigo-200' : 'text-gray-500 italic text-base'
              }`}
              id="generated-password"
            />
            
            {/* Action buttons inside field */}
            <div className="absolute right-3 flex items-center space-x-1.5">
              {/* Show/Hide password toggle */}
              {password && (
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  title={showPassword ? "Hide Password" : "Show Password"}
                  className="p-2 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-white/5 active:scale-95 transition-all"
                >
                  {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              )}

              {/* Regenerate Button */}
              <button
                onClick={handleRegenerate}
                title="Regenerate Password"
                className="p-2 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-white/5 active:scale-90 transition-all duration-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18" height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={isRotating ? "animate-spin" : ""}
                >
                  <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
                </svg>
              </button>

              {/* Copy Button */}
              <button
                onClick={copyToClipboard}
                disabled={!password}
                id="copy-btn"
                className={`p-2 rounded-lg transition-all duration-300 active:scale-95 flex items-center justify-center ${
                  isCopied
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                    : "text-indigo-400 hover:text-indigo-300 hover:bg-white/5 disabled:opacity-50"
                }`}
                title={isCopied ? "Copied!" : "Copy to Clipboard"}
              >
                {isCopied ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Password Strength Indicator */}
          <div className="px-1.5 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400">Strength: <span className={`font-semibold uppercase tracking-wider ${strengthInfo.text}`}>{strengthInfo.label}</span></span>
              <span className="text-gray-500 text-[10px] md:text-xs text-right max-w-[70%]">{strengthInfo.desc}</span>
            </div>
            
            {/* Visual Segments */}
            <div className="flex space-x-1.5 h-1.5 w-full">
              {[25, 50, 75, 100].map((step, idx) => (
                <div
                  key={idx}
                  className={`h-full flex-1 rounded-full transition-all duration-500 ${
                    strengthInfo.score >= step
                      ? strengthInfo.color
                      : "bg-white/10"
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Controls Panel */}
        <section className="space-y-6">
          
          {/* Slider for Length */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label htmlFor="length-slider" className="text-sm font-semibold text-gray-300">
                Password Length
              </label>
              <div className="relative">
                <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/25 rounded-lg text-indigo-400 text-sm font-bold font-mono">
                  {length}
                </span>
              </div>
            </div>
            <div className="relative pt-1">
              <input
                type="range"
                id="length-slider"
                min="6"
                max="32"
                value={length}
                onChange={(e) => setLength(parseInt(e.target.value))}
                className="w-full h-1.5"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-1 px-0.5">
                <span>6</span>
                <span>12</span>
                <span>18</span>
                <span>24</span>
                <span>30</span>
                <span>32</span>
              </div>
            </div>
          </div>

          {/* Checkboxes Settings */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-gray-400 tracking-wider uppercase mb-1">
              Include / Customize
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Uppercase */}
              <label className="flex items-center space-x-3 p-3 bg-slate-900/30 border border-white/5 hover:bg-slate-900/50 hover:border-indigo-500/20 rounded-xl cursor-pointer transition-all duration-200">
                <input
                  type="checkbox"
                  checked={includeUppercase}
                  onChange={(e) => setIncludeUppercase(e.target.checked)}
                  className="w-4.5 h-4.5 accent-indigo-500 cursor-pointer rounded"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-300">Uppercase Letters</span>
                  <span className="text-[10px] text-gray-500 font-mono">A-Z</span>
                </div>
              </label>

              {/* Lowercase */}
              <label className="flex items-center space-x-3 p-3 bg-slate-900/30 border border-white/5 hover:bg-slate-900/50 hover:border-indigo-500/20 rounded-xl cursor-pointer transition-all duration-200">
                <input
                  type="checkbox"
                  checked={includeLowercase}
                  onChange={(e) => setIncludeLowercase(e.target.checked)}
                  className="w-4.5 h-4.5 accent-indigo-500 cursor-pointer rounded"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-300">Lowercase Letters</span>
                  <span className="text-[10px] text-gray-500 font-mono">a-z</span>
                </div>
              </label>

              {/* Numbers */}
              <label className="flex items-center space-x-3 p-3 bg-slate-900/30 border border-white/5 hover:bg-slate-900/50 hover:border-indigo-500/20 rounded-xl cursor-pointer transition-all duration-200">
                <input
                  type="checkbox"
                  checked={includeNumbers}
                  onChange={(e) => setIncludeNumbers(e.target.checked)}
                  className="w-4.5 h-4.5 accent-indigo-500 cursor-pointer rounded"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-300">Numbers</span>
                  <span className="text-[10px] text-gray-500 font-mono">0-9</span>
                </div>
              </label>

              {/* Special Characters */}
              <label className="flex items-center space-x-3 p-3 bg-slate-900/30 border border-white/5 hover:bg-slate-900/50 hover:border-indigo-500/20 rounded-xl cursor-pointer transition-all duration-200">
                <input
                  type="checkbox"
                  checked={includeSymbols}
                  onChange={(e) => setIncludeSymbols(e.target.checked)}
                  className="w-4.5 h-4.5 accent-indigo-500 cursor-pointer rounded"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-300">Special Symbols</span>
                  <span className="text-[10px] text-gray-500 font-mono">!@#$%^&*</span>
                </div>
              </label>
            </div>

            {/* Extra Premium Option: Exclude Similar Characters */}
            <label className="flex items-center space-x-3 p-3 bg-indigo-500/5 border border-indigo-500/10 hover:border-indigo-500/20 rounded-xl cursor-pointer transition-all duration-200">
              <input
                type="checkbox"
                checked={excludeSimilar}
                onChange={(e) => setExcludeSimilar(e.target.checked)}
                className="w-4.5 h-4.5 accent-indigo-500 cursor-pointer rounded"
              />
              <div className="flex flex-col">
                <span className="text-xs font-medium text-indigo-300">Exclude Ambiguous Characters</span>
                <span className="text-[10px] text-indigo-400/60">Avoid characters that look similar (e.g. o, 0, i, l, 1)</span>
              </div>
            </label>
          </div>
        </section>

        {/* Generate Button */}
        <button
          onClick={handleRegenerate}
          disabled={!includeUppercase && !includeLowercase && !includeNumbers && !includeSymbols}
          className="w-full mt-6 py-4 px-6 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:from-gray-800 disabled:to-gray-800 disabled:cursor-not-allowed text-white font-bold rounded-2xl shadow-[0_4px_20px_rgba(99,102,241,0.3)] hover:shadow-[0_4px_25px_rgba(168,85,247,0.4)] active:scale-[0.98] transition-all duration-300 flex items-center justify-center space-x-2.5 text-base md:text-lg border border-white/10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={isRotating ? "animate-spin" : ""}>
            <path d="M21 2v6h-6" />
            <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
            <path d="M3 22v-6h6" />
            <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
          </svg>
          <span>Generate Secure Password</span>
        </button>

        {/* Password History Drawer */}
        {history.length > 0 && (
          <section className="mt-8 pt-6 border-t border-white/8">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center space-x-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>Recent Passwords</span>
              </h3>
              <button
                onClick={() => {
                  setHistory([]);
                  localStorage.removeItem("passvault_history");
                }}
                className="text-[10px] font-bold text-red-400/80 hover:text-red-400 transition-colors uppercase tracking-wider"
              >
                Clear History
              </button>
            </div>
            
            <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
              {history.map((pass, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2.5 bg-slate-900/30 border border-white/5 rounded-xl text-xs md:text-sm font-mono text-gray-300 hover:bg-slate-900/50 hover:border-white/10 transition-all duration-200"
                >
                  <span className="truncate pr-4 tracking-wider select-all">{pass}</span>
                  <button
                    onClick={() => copyHistoryItem(pass, index)}
                    className={`p-1.5 rounded-lg transition-all duration-200 flex items-center justify-center ${
                      isHistoryCopied === index
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/20"
                        : "text-gray-500 hover:text-indigo-400 hover:bg-white/5"
                    }`}
                    title={isHistoryCopied === index ? "Copied!" : "Copy Password"}
                  >
                    {isHistoryCopied === index ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}

export default App;
