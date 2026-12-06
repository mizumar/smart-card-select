import type { CreditCard } from "@/data/cards";

/**
 * お気に入りカード抽出
 * @param cards
 * @param favoriteIds
 * @returns CreditCard[]
 */
export function getFavoriteCards(
  cards: CreditCard[],
  favoriteIds: string[],
): CreditCard[] {
  return cards.filter((card) => favoriteIds.includes(card.id));
}
