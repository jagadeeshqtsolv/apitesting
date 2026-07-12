import type { Page, APIRequestContext } from "@playwright/test";
import { ImportedApis } from "../api/ImportedApis";

export class APIFlowsPage {
  constructor(private readonly page: Page) {}

  async reusableDemoUseCase(request: APIRequestContext, vars: Record<string, string>): Promise<void> {
    const importedApis = new ImportedApis();
    Object.assign(vars, await importedApis.loginGetAccessRefreshToken(request, vars));
    Object.assign(vars, await importedApis.getAuthenticatedUserMe(request, vars));
    Object.assign(vars, await importedApis.refreshToken(request, vars));
    Object.assign(vars, await importedApis.loginAliasUserLogin(request, vars));
    Object.assign(vars, await importedApis.getAuthenticatedUserAliasUserMe(request, vars));
    Object.assign(vars, await importedApis.getAllProducts(request, vars));
  }

}
