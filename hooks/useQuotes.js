import { useContext } from "react";
import { quotesContext } from "../contexts/quotesContext";

export function useQuotes() {
  const context = useContext(quotesContext);
  if (!context) {
    throw new Error("useQuotes must be used within a QuotesProvider");
  }
  return context;
}
