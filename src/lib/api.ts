import { StockQuote } from "@/types";

const API_KEY = process.env.NEXT_PUBLIC_API_KEY;
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function getStockQuote(
  symbol: string,
): Promise<StockQuote | null> {
  try {
    const response = await fetch(
      `${BASE_URL}?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`,
    );
    const data = await response.json();

    if (data["Global Quote"]) {
      const quote = data["Global Quote"];
      return {
        symbol: quote["01. symbol"],
        price: parseFloat(quote["05. price"]),
        timestamp: new Date().toISOString(),
        high: parseFloat(quote["03. high"]),
        low: parseFloat(quote["04. low"]),
        volume: parseInt(quote["06. volume"]),
      };
    }
    return null;
  } catch (error) {
    console.error(`Error fetching quote for ${symbol}:`, error);
    return null;
  }
}

export async function getIntraday(symbol: string) {
  try {
    const response = await fetch(
      `${BASE_URL}?function=TIME_SERIES_INTRADAY&symbol=${symbol}&interval=60min&apikey=${API_KEY}`,
      // Add limit parameter to API call
    );
    return await response.json();
  } catch (error) {
    console.error(`Error fetching intraday data:`, error);
    return null;
  }
}

export async function searchSymbol(keywords: string) {
  try {
    const response = await fetch(
      `${BASE_URL}?function=SYMBOL_SEARCH&keywords=${keywords}&limit=5&apikey=${API_KEY}`,
    );
    const data = await response.json();
    return data.bestMatches || [];
  } catch (error) {
    console.error(`Error searching symbol:`, error);
    return [];
  }
}
