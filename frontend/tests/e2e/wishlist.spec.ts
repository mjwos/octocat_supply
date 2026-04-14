import { expect, test } from "@playwright/test";

test.describe("Wishlist flow", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("save a product, navigate to wishlist, and keep it after reload", async ({
    page,
  }) => {
    await page.goto("/products");
    await expect(page.getByRole("heading", { name: "Products" })).toBeVisible();

    const toggleButton = page.getByRole("button", {
      name: "Save SmartFeeder One to wishlist",
    });

    await toggleButton.click();
    await expect(
      page.getByRole("button", {
        name: "Remove SmartFeeder One from wishlist",
      }),
    ).toBeVisible();

    const wishlistLink = page.getByRole("link", { name: /wishlist/i });
    await expect(wishlistLink).toContainText("1");

    await wishlistLink.click();
    await expect(page).toHaveURL(/\/wishlist/);
    await expect(page.getByRole("heading", { name: "Wishlist" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "SmartFeeder One" }),
    ).toBeVisible();

    await page.reload();
    await expect(
      page.getByRole("heading", { name: "SmartFeeder One" }),
    ).toBeVisible();
    await expect(page.getByText("1 item saved for later.")).toBeVisible();
  });

  test("remove a single wishlist item and update the navigation badge", async ({
    page,
  }) => {
    await page.goto("/products");
    await page
      .getByRole("button", { name: "Save SmartFeeder One to wishlist" })
      .click();
    await page.getByRole("link", { name: /wishlist/i }).click();

    await page
      .getByRole("button", { name: "Remove SmartFeeder One from wishlist" })
      .click();

    await expect(page.getByText("0 items saved for later.")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Your wishlist is empty" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Browse Products" }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: /wishlist/i })).toContainText(
      "0",
    );
  });

  test("clear the wishlist and return to the product catalog from the empty state", async ({
    page,
  }) => {
    await page.goto("/products");
    await expect(page.getByRole("heading", { name: "Products" })).toBeVisible();
    await page
      .getByRole("button", { name: "Save SmartFeeder One to wishlist" })
      .click();
    await page
      .getByRole("button", { name: "Save AutoClean Litter Dome to wishlist" })
      .click();

    await page.getByRole("link", { name: /wishlist/i }).click();
    await expect(page.getByText("2 items saved for later.")).toBeVisible();

    await page.getByRole("button", { name: "Clear wishlist" }).click();

    await expect(
      page.getByRole("heading", { name: "Your wishlist is empty" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Browse Products" }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: /wishlist/i })).toContainText(
      "0",
    );

    await page.getByRole("link", { name: "Browse Products" }).click();
    await expect(page).toHaveURL(/\/products/);
    await expect(page.getByRole("heading", { name: "Products" })).toBeVisible();
  });
});
