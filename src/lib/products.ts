/** Helper condivisi per i prodotti: usati da card, liste, dettaglio e schema.org. */

export type StockStatus = "in-store" | "limited" | "order" | undefined;

/** Mappa lo stato magazzino sul tipo schema.org corrispondente. */
export function schemaAvailability(stock: StockStatus): string {
  switch (stock) {
    case "limited":
      return "https://schema.org/LimitedAvailability";
    case "order":
      return "https://schema.org/PreOrder";
    case "in-store":
    default:
      return "https://schema.org/InStock";
  }
}
