"use client";

import { useMemo } from "react";
import { useFavoritesStore } from "@/store/useFavoritesStore";
import { cards } from "@/data/cards";
import { CardItem } from "@/components/CardItem";
import { Heart } from "lucide-react";
import { CompareBottomSheet } from "@/components/CompareBottomSheet";
import { getFavoriteCards } from "@/lib/favorite-cards";

export default function FavoriteClient() {
  const favoriteIds = useFavoritesStore((state) => state.favoriteIds);

  const favoriteCards = useMemo(
    () => getFavoriteCards(cards, favoriteIds),
    [favoriteIds],
  );

  return (
    <main className="flex-1 min-h-screen bg-gray-50 pb-28">
      <div className="max-w-6xl mx-auto p-4">
        <div className="mb-4">
          <h1 className="text-sm font-bold tracking-wide text-gray-800">
            お気に入り
          </h1>
          <p className="mt-1 text-[11px] leading-relaxed text-gray-500">
            お気に入りに登録したカードを確認できます。
          </p>
        </div>
        {/* ─── カード一覧描画エリア ─── */}
        {favoriteCards.length === 0 ? (
          /* お気に入り0件 */
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200 p-4">
            <Heart className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-bold text-slate-600">
              お気に入りに追加されたカードはありません
            </p>
            <p className="text-[10px] text-slate-400 mt-1">
              カード内にあるハートボタンを押すとここに追加されます
            </p>
          </div>
        ) : (
          /* カード一覧 */
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 items-start">
            {favoriteCards.map((card) => (
              <CardItem key={card.id} card={card} />
            ))}
          </div>
        )}
      </div>
      {/* 2枚比較ボトムシート */}
      <CompareBottomSheet cards={cards} />
    </main>
  );
}
