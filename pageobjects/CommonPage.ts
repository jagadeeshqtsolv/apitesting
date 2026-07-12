import type { Locator, Page } from "@playwright/test";
import {
  checkWhenVisible,
  clearWhenVisible,
  clickOpensNewPage,
  clickWhenVisible,
  closePage,
  doubleClickWhenVisible,
  expectChecked,
  expectContainsText,
  expectCount,
  expectCountGreaterThan,
  expectDisabled,
  expectEnabled,
  expectFocused,
  expectHidden,
  expectPageTitle,
  expectSelected,
  expectText,
  expectUnchecked,
  expectValue,
  expectVisible,
  fill,
  fillWhenVisible,
  getTextWhenVisible,
  goBack,
  hoverWhenVisible,
  longPressWhenVisible,
  navigateTo,
  scrollIntoView,
  scrollIntoViewWhenVisible,
  selectOptionWhenVisible,
  takeScreenshot,
  typeTextWhenVisible,
  uncheckWhenVisible,
  waitForHidden,
  waitForNewPage,
  waitForVisible,
  waitMs,
  webLocator,
} from "../support/web-actions";

export class CommonPage {
  private static readonly L = {
    fillInSearchBoxWithDbValueForDemo: { strategy: 'css' as const, value: 'aria-label="Search"', actionKind: 'textbox' as const },
    clickOnSearch: { strategy: 'text' as const, value: 'Click on search', actionKind: 'button' as const },
  } as const;

  constructor(private readonly page: Page) {}


  async fillFillInSearchBoxWithDbValueForDemo(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, CommonPage.L.fillInSearchBoxWithDbValueForDemo), value);
  }

  async clearFillInSearchBoxWithDbValueForDemo(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, CommonPage.L.fillInSearchBoxWithDbValueForDemo));
  }

  async typeTextFillInSearchBoxWithDbValueForDemo(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, CommonPage.L.fillInSearchBoxWithDbValueForDemo), value);
  }

  async expectFillInSearchBoxWithDbValueForDemoVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, CommonPage.L.fillInSearchBoxWithDbValueForDemo), timeoutMs);
  }

  async expectFillInSearchBoxWithDbValueForDemoHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CommonPage.L.fillInSearchBoxWithDbValueForDemo), timeoutMs);
  }

  async expectFillInSearchBoxWithDbValueForDemoText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CommonPage.L.fillInSearchBoxWithDbValueForDemo), expected, timeoutMs);
  }

  async expectFillInSearchBoxWithDbValueForDemoContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CommonPage.L.fillInSearchBoxWithDbValueForDemo), substring, timeoutMs);
  }

  async expectFillInSearchBoxWithDbValueForDemoValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CommonPage.L.fillInSearchBoxWithDbValueForDemo), value, timeoutMs);
  }

  async expectFillInSearchBoxWithDbValueForDemoEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CommonPage.L.fillInSearchBoxWithDbValueForDemo), timeoutMs);
  }

  async expectFillInSearchBoxWithDbValueForDemoDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CommonPage.L.fillInSearchBoxWithDbValueForDemo), timeoutMs);
  }

  async expectFillInSearchBoxWithDbValueForDemoChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CommonPage.L.fillInSearchBoxWithDbValueForDemo), timeoutMs);
  }

  async expectFillInSearchBoxWithDbValueForDemoUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CommonPage.L.fillInSearchBoxWithDbValueForDemo), timeoutMs);
  }

  async expectFillInSearchBoxWithDbValueForDemoFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CommonPage.L.fillInSearchBoxWithDbValueForDemo), timeoutMs);
  }

  async expectFillInSearchBoxWithDbValueForDemoCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CommonPage.L.fillInSearchBoxWithDbValueForDemo), count, timeoutMs);
  }

  async scrollFillInSearchBoxWithDbValueForDemoIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CommonPage.L.fillInSearchBoxWithDbValueForDemo));
  }


  async clickClickOnSearch(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.clickOnSearch));
  }

  async doubleClickClickOnSearch(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CommonPage.L.clickOnSearch));
  }

  async longPressClickOnSearch(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CommonPage.L.clickOnSearch));
  }

  async expectClickOnSearchVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, CommonPage.L.clickOnSearch), timeoutMs);
  }

  async expectClickOnSearchHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CommonPage.L.clickOnSearch), timeoutMs);
  }

  async expectClickOnSearchText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CommonPage.L.clickOnSearch), expected, timeoutMs);
  }

  async expectClickOnSearchContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CommonPage.L.clickOnSearch), substring, timeoutMs);
  }

  async expectClickOnSearchValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CommonPage.L.clickOnSearch), value, timeoutMs);
  }

  async expectClickOnSearchEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CommonPage.L.clickOnSearch), timeoutMs);
  }

  async expectClickOnSearchDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CommonPage.L.clickOnSearch), timeoutMs);
  }

  async expectClickOnSearchChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CommonPage.L.clickOnSearch), timeoutMs);
  }

  async expectClickOnSearchUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CommonPage.L.clickOnSearch), timeoutMs);
  }

  async expectClickOnSearchFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CommonPage.L.clickOnSearch), timeoutMs);
  }

  async expectClickOnSearchCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CommonPage.L.clickOnSearch), count, timeoutMs);
  }

  async scrollClickOnSearchIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CommonPage.L.clickOnSearch));
  }

}
