import type { Metadata } from "next";
import FavoriteClient from "./FavoriteClient";

export const metadata: Metadata = {
  //個人の状態で中身が変わる。クローラーには空に見えるためインデックスしない。
  robots: {
    index: false,
    follow: false,
  },
};

export default function FavoritePage() {
  return <FavoriteClient />;
}
