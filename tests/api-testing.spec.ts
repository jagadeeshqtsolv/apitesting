import { test, expect } from '@support/fixtures';
import env from '@support/env';
import { DbQueries } from '../db/DbQueries';
import { ImportedApis } from '../api/ImportedApis';

test('API Testing - Demo', { tag: ["@P1","@api-testing-demo","@req-3e17f99e-475e-4a3f-9d25-0a6d73a01b3b"] }, async ({ page, request }) => {
  const vars: Record<string, string> = {};
  const importedApis = new ImportedApis();
  await test.step('Click — Call ImportedApis.loginGetAccessRefreshToken', async () => {
    Object.assign(vars, await importedApis.loginGetAccessRefreshToken(request, vars));
  });
  await test.step('Click — Call ImportedApis.getAuthenticatedUserMe', async () => {
    Object.assign(vars, await importedApis.getAuthenticatedUserMe(request, vars));
  });
  await test.step('Click — Call ImportedApis.refreshToken', async () => {
    Object.assign(vars, await importedApis.refreshToken(request, vars));
  });
});

test('Re-usable - API - Demo Usecase', { tag: ["@reusable","@P1","@re-usable-api-demo-usecase","@req-3e17f99e-475e-4a3f-9d25-0a6d73a01b3b"] }, async ({ page, aPIFlowsPage, request }) => {
  const vars: Record<string, string> = {};
  await test.step('Click — Reusable method created using api;s', async () => {
    await aPIFlowsPage.reusableDemoUseCase(request, vars);
  });
});

test('Salsesforce - SOQL Query', { tag: ["@P1","@salsesforce-soql-query","@req-3e17f99e-475e-4a3f-9d25-0a6d73a01b3b"] }, async ({ page }) => {
  const vars: Record<string, string> = {};
  const dbQueries = new DbQueries();
  await test.step('Click — Query DbQueries.findAccountsUsingSOQL', async () => {
    Object.assign(vars, await dbQueries.findAccountsUsingSOQL(vars));
  });
  await test.step('Custom code', async () => {
    console.log(vars)
  });
});

test('API & DB + UI Together', { tag: ["@P1","@api-db-together","@req-3e17f99e-475e-4a3f-9d25-0a6d73a01b3b"] }, async ({ page, request, commonPage }) => {
  const vars: Record<string, string> = {};
  const importedApis = new ImportedApis();
  const dbQueries = new DbQueries();
  await test.step('Click — Call ImportedApis.loginGetAccessRefreshToken', async () => {
    Object.assign(vars, await importedApis.loginGetAccessRefreshToken(request, vars));
  });
  await test.step('Click — Query DbQueries.findAccountsUsingSOQL', async () => {
    Object.assign(vars, await dbQueries.findAccountsUsingSOQL(vars));
  });
  await test.step('Navigate to URL — Navigate to Google.com', async () => {
    await page.goto('https://google.com');
  });
  await test.step('Fill — fill in search box with DB Value for Demo — (aria-label="Search")', async () => {
    await commonPage.fillFillInSearchBoxWithDbValueForDemo(vars["db.Name"]);
  });
  await test.step('Custom code - Entering Keyboard action', async () => {
    await page.keyboard.press('Enter');
  });
});
