import { useState, useEffect } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch(
      `https://v6.exchangerate-api.com/v6/YOUR_API_KEY/latest/USD
${currency}.json`
    )
      .then((response) => response.json())
      .then((response) => {
        setData(response[currency]); 
      })
      .catch((error) => console.log(error));
  }, [currency.toLowerCase()]);
  console.log(data);
  return data;
}

export default useCurrencyInfo;
