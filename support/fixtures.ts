import { test as base, expect } from "@playwright/test";
import { APIFlowsPage } from "../pageobjects/APIFlowsPage";
import { CommonPage } from "../pageobjects/CommonPage";

type AppFixtures = {
  aPIFlowsPage: APIFlowsPage;
  commonPage: CommonPage;
};

export const test = base.extend<AppFixtures>({
  aPIFlowsPage: async ({ page }, use) => {
    await use(new APIFlowsPage(page));
  },
  commonPage: async ({ page }, use) => {
    await use(new CommonPage(page));
  },
});

export { expect };
