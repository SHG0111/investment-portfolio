import { useState, useCallback, useEffect, useRef } from "react";
import { searchSymbol } from "@/lib/api";

export interface SearchResult {
  symbol: string;
  name: string;
  type: string;
  region: string;
  marketOpen: string;
  marketClose: string;
  timezone: string;
  currency: string;
  matchScore: string;
}

export interface ApiSearchResult {
  "1. symbol": string;
  "2. name": string;
  "3. type": string;
  "4. region": string;
  "5. marketOpen": string;
  "6. marketClose": string;
  "7. timezone": string;
  "8. currency": string;
  "9. matchScore": string;
}

export function useStockSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const searchTimeout = useRef<NodeJS.Timeout | null>(null);
  const performSearch = useCallback(async (query: string) => {
    if (!query || query.length < 1) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    setIsLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const searchResults = await searchSymbol(query);

      const formatted = searchResults.map((result: ApiSearchResult) => ({
        symbol: result["1. symbol"],
        name: result["2. name"],
        type: result["3. type"],
        region: result["4. region"],
        marketOpen: result["5. marketOpen"],
        marketClose: result["6. marketClose"],
        timezone: result["7. timezone"],
        currency: result["8. currency"],
        matchScore: result["9. matchScore"],
      }));

      setResults(formatted);
    } catch (err) {
      setError("Failed to search stocks. Please try again.");
      console.error("Search error:", err);
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, []);
  // Debounce search - wait 300ms after user stops typing
  useEffect(() => {
    if (searchTimeout.current) {
      clearTimeout(searchTimeout.current);
    }

    searchTimeout.current = setTimeout(() => {
      if (searchQuery.length > 0) {
        performSearch(searchQuery);
      }
    }, 300);

    return () => {
      if (searchTimeout.current) {
        clearTimeout(searchTimeout.current);
      }
    };
  }, [searchQuery, performSearch]);
  const clearSearch = useCallback(() => {
    setSearchQuery("");
    setResults([]);
    setError(null);
    setHasSearched(false);
  }, []);

  return {
    searchQuery,
    setSearchQuery,
    results,
    isLoading,
    error,
    hasSearched,
    performSearch,
    clearSearch,
  };
}
