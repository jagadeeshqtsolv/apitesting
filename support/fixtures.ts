import { test as base, expect } from "@playwright/test";
import { APIFlowsPage } from "../pageobjects/APIFlowsPage";

type AppFixtures = {
  aPIFlowsPage: APIFlowsPage;
};

export const test = base.extend<AppFixtures>({
  aPIFlowsPage: async ({ page }, use) => {
    await use(new APIFlowsPage(page));
  },
});

export { expect };
