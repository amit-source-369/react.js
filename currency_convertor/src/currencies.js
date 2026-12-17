export const currencyData = {
  USD: { name: "US Dollar", flag: "us", symbol: "$" },
  EUR: { name: "Euro", flag: "eu", symbol: "€" },
  GBP: { name: "British Pound", flag: "gb", symbol: "£" },
  INR: { name: "Indian Rupee", flag: "in", symbol: "₹" },
  JPY: { name: "Japanese Yen", flag: "jp", symbol: "¥" },
  AUD: { name: "Australian Dollar", flag: "au", symbol: "A$" },
  CAD: { name: "Canadian Dollar", flag: "ca", symbol: "C$" },
  CHF: { name: "Swiss Franc", flag: "ch", symbol: "CHF" },
  CNY: { name: "Chinese Yuan", flag: "cn", symbol: "元" },
  NZD: { name: "New Zealand Dollar", flag: "nz", symbol: "NZ$" },
  SGD: { name: "Singapore Dollar", flag: "sg", symbol: "S$" },
  HKD: { name: "Hong Kong Dollar", flag: "hk", symbol: "HK$" },
  SEK: { name: "Swedish Krona", flag: "se", symbol: "kr" },
  NOK: { name: "Norwegian Krone", flag: "no", symbol: "kr" },
  DKK: { name: "Danish Krone", flag: "dk", symbol: "kr" },
  TRY: { name: "Turkish Lira", flag: "tr", symbol: "₺" },
  RUB: { name: "Russian Ruble", flag: "ru", symbol: "₽" },
  BRL: { name: "Brazilian Real", flag: "br", symbol: "R$" },
  ZAR: { name: "South African Rand", flag: "za", symbol: "R" },
  MXN: { name: "Mexican Peso", flag: "mx", symbol: "$" },
  KRW: { name: "South Korean Won", flag: "kr", symbol: "₩" },
  IDR: { name: "Indonesian Rupiah", flag: "id", symbol: "Rp" },
  MYR: { name: "Malaysian Ringgit", flag: "my", symbol: "RM" },
  PHP: { name: "Philippine Peso", flag: "ph", symbol: "₱" },
  THB: { name: "Thai Baht", flag: "th", symbol: "฿" },
  VND: { name: "Vietnamese Dong", flag: "vn", symbol: "₫" },
  ILS: { name: "Israeli New Shekel", flag: "il", symbol: "₪" },
  PLN: { name: "Polish Zloty", flag: "pl", symbol: "zł" },
  CZK: { name: "Czech Koruna", flag: "cz", symbol: "Kč" },
  HUF: { name: "Hungarian Forint", flag: "hu", symbol: "Ft" },
  AED: { name: "UAE Dirham", flag: "ae", symbol: "د.إ" },
  SAR: { name: "Saudi Riyal", flag: "sa", symbol: "ر.س" },
  EGP: { name: "Egyptian Pound", flag: "eg", symbol: "E£" },
  PKR: { name: "Pakistani Rupee", flag: "pk", symbol: "₨" },
  BDT: { name: "Bangladeshi Taka", flag: "bd", symbol: "৳" },
  LKR: { name: "Sri Lankan Rupee", flag: "lk", symbol: "₨" },
  UAH: { name: "Ukrainian Hryvnia", flag: "ua", symbol: "₴" },
  KWD: { name: "Kuwaiti Dinar", flag: "kw", symbol: "د.ك" },
  QAR: { name: "Qatari Rial", flag: "qa", symbol: "ر.ق" },
  OMR: { name: "Omani Rial", flag: "om", symbol: "ر.ع." },
  BHD: { name: "Bahraini Dinar", flag: "bh", symbol: ".د.ب" },
  CLP: { name: "Chilean Peso", flag: "cl", symbol: "$" },
  COP: { name: "Colombian Peso", flag: "co", symbol: "$" },
  PEN: { name: "Peruvian Sol", flag: "pe", symbol: "S/." },
  UYU: { name: "Uruguayan Peso", flag: "uy", symbol: "$U" },
  ARS: { name: "Argentine Peso", flag: "ar", symbol: "$" },
  RON: { name: "Romanian Leu", flag: "ro", symbol: "lei" },
  BGN: { name: "Bulgarian Lev", flag: "bg", symbol: "лв" }
};

export const getCurrencyInfo = (code) => {
  if (currencyData[code]) {
    return currencyData[code];
  }
  return {
    name: code,
    flag: code.substring(0, 2).toLowerCase(),
    symbol: code
  };
};
