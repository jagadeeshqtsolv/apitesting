import type { Page } from "@playwright/test";
import { clickWhenVisible, fillWhenVisible, webLocator } from "../support/web-actions";

export class CommonPage {
  private static readonly L = {
    searchInput: { strategy: 'css' as const, value: '[aria-label="Search"]', actionKind: 'textbox' as const },
  } as const;

  constructor(private readonly page: Page) {}

  async search(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, CommonPage.L.searchInput), value);
    await clickWhenVisible(webLocator(this.page, CommonPage.L.searchInput));
  }
}
