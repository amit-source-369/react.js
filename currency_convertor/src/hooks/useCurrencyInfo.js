import { useState, useEffect } from "react";

export default function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    let active = true;
    if (!currency) return;

    fetch(`https://open.er-api.com/v6/latest/${currency}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        return res.json();
      })
      .then((res) => {
        if (active && res.rates) {
          setData(res.rates);
        }
      })
      .catch((err) => {
        console.error("Error fetching currency rates:", err);
      });

    return () => {
      active = false;
    };
  }, [currency]);

  return data;
}
