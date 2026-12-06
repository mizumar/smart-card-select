import { test, expect } from "@playwright/test";

test.describe("お気に入りページ E2Eテスト", () => {
  test.beforeEach(async ({ page }) => {
    // ローカルストレージをクリアしてトップページへアクセス
    await page.goto("/");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test("ヘッダーのお気に入りリンクからページへ遷移できること", async ({
    page,
  }) => {
    // 1. トップページからお気に入りページへ遷移
    await page.getByRole("link", { name: "お気に入り" }).click();

    // 2. URLの確認
    await expect(page).toHaveURL("/favorite");

    // 3. お気に入りページの表示確認
    await expect(
      page.getByRole("heading", { name: "お気に入り" }),
    ).toBeVisible();
  });

  test("お気に入りに登録したカードだけが表示されること", async ({ page }) => {
    // 1. トップページで1枚目のカードをお気に入りに追加
    const firstCardHeart = page
      .getByRole("button", { name: "お気に入りに追加" })
      .first();

    await firstCardHeart.click();

    // 2. お気に入りページへ遷移
    await page.goto("/favorite");

    // 3. 登録したカードが表示されていること
    const cardItems = page.getByTestId("card-item");
    await expect(cardItems).toHaveCount(1);
  });

  test("お気に入りページで解除するとカードが一覧から消えること", async ({
    page,
  }) => {
    // 1. トップページで1枚目のカードをお気に入りに追加
    await page
      .getByRole("button", { name: "お気に入りに追加" })
      .first()
      .click();

    // 2. お気に入りページへ遷移
    await page.goto("/favorite");

    // 3. 登録したカードが表示されていること
    const cardItems = page.getByTestId("card-item");
    await expect(cardItems).toHaveCount(1);

    // 4. お気に入りを解除
    await page.getByRole("button", { name: "お気に入りから解除" }).click();

    // 5. カードが消え、Empty Stateが表示されること
    await expect(
      page.getByText("お気に入りに追加されたカードはありません"),
    ).toBeVisible();

    await expect(cardItems).toHaveCount(0);
  });

  test("お気に入りが0件の場合にEmpty Stateが表示されること", async ({
    page,
  }) => {
    // 1. お気に入りページへ遷移
    await page.goto("/favorite");

    // 2. Empty Stateの表示確認
    await expect(
      page.getByText("お気に入りに追加されたカードはありません"),
    ).toBeVisible();
  });

  test("お気に入りページをリロードしても登録状態が維持されること", async ({
    page,
  }) => {
    // 1. トップページでお気に入りに追加
    await page
      .getByRole("button", { name: "お気に入りに追加" })
      .first()
      .click();

    // 2. お気に入りページへ遷移
    await page.goto("/favorite");

    const cardItems = page.getByTestId("card-item");
    await expect(cardItems).toHaveCount(1);

    // 3. ページをリロード
    await page.reload();

    // 4. 登録状態が維持されていること
    await expect(cardItems).toHaveCount(1);
  });

  test("検索エンジンにインデックスされない設定になっていること", async ({
    page,
  }) => {
    await page.goto("/favorite");

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
  });
});
