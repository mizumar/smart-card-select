import { getFavoriteCards } from "../favorite-cards";
import type { CreditCard } from "@/data/cards";

describe("getFavoriteCards", () => {
  const cards = [
    { id: "rakuten", name: "楽天カード" },
    { id: "smbc", name: "三井住友カード" },
    { id: "jcb", name: "JCBカード" },
  ] as CreditCard[];

  test("お気に入りIDに一致するカードだけを取得できる", () => {
    const result = getFavoriteCards(cards, ["rakuten"]);

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("rakuten");
  });

  test("複数のお気に入りカードを取得できる", () => {
    const result = getFavoriteCards(cards, ["rakuten", "jcb"]);

    expect(result).toHaveLength(2);
    expect(result.map((card) => card.id)).toEqual(["rakuten", "jcb"]);
  });

  test("お気に入りIDが空の場合は空配列を返す", () => {
    const result = getFavoriteCards(cards, []);

    expect(result).toEqual([]);
  });

  test("存在しないIDは無視される", () => {
    const result = getFavoriteCards(cards, ["unknown"]);

    expect(result).toEqual([]);
  });

  test("元のカード配列の並び順を維持する", () => {
    const result = getFavoriteCards(cards, ["jcb", "rakuten"]);

    expect(result.map((card) => card.id)).toEqual(["rakuten", "jcb"]);
  });
});
