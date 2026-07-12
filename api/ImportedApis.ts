// Auto-generated from saved API definitions — regenerated whenever "ImportedApis" APIs change. Do not edit by hand.
import type { APIRequestContext } from '@playwright/test';
import env from '@support/env';
import { assertStatus, getByPath, resolveTemplate } from './_runtime';

export class ImportedApis {
  async testRouteGET(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/test", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async testRoutePOST(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/test", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.post(url.toString(), { headers, data: resolveTemplate("{\n  \"hello\": \"world\"\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "POST", url.toString(), body);
    return {};
  }

  async testRoutePUT(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/test", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.put(url.toString(), { headers, data: resolveTemplate("{\n  \"hello\": \"world updated\"\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "PUT", url.toString(), body);
    return {};
  }

  async testRoutePATCH(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/test", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.patch(url.toString(), { headers, data: resolveTemplate("{\n  \"hello\": \"world patched\"\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "PATCH", url.toString(), body);
    return {};
  }

  async testRouteDELETE(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/test", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    const res = await request.delete(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "DELETE", url.toString(), body);
    return {};
  }

  async getCallerIPAddress(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/ip", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async loginGetAccessRefreshToken(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/auth/login", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.post(url.toString(), { headers, data: resolveTemplate("{\n  \"username\": \"{{env.username}}\",\n  \"password\": \"{{env.password}}\",\n  \"expiresInMins\": 30\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [200], "POST", url.toString(), body);
    return {
      "bearerToken": String(getByPath(body, "accessToken") ?? ""),
      "refreshToken": String(getByPath(body, "refreshToken") ?? ""),
      "userId": String(getByPath(body, "id") ?? ""),
    };
  }

  async getAuthenticatedUserMe(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/auth/me", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async refreshToken(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/auth/refresh", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.post(url.toString(), { headers, data: resolveTemplate("{\n  \"refreshToken\": \"{{refreshToken}}\",\n  \"expiresInMins\": 30\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [200], "POST", url.toString(), body);
    return {
      "bearerToken": String(getByPath(body, "accessToken") ?? ""),
      "refreshToken": String(getByPath(body, "refreshToken") ?? ""),
    };
  }

  async loginAliasUserLogin(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/user/login", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.post(url.toString(), { headers, data: resolveTemplate("{\n  \"username\": \"{{env.username}}\",\n  \"password\": \"{{env.password}}\",\n  \"expiresInMins\": 30\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [200], "POST", url.toString(), body);
    return {
      "bearerToken": String(getByPath(body, "accessToken") ?? ""),
      "refreshToken": String(getByPath(body, "refreshToken") ?? ""),
      "userId": String(getByPath(body, "id") ?? ""),
    };
  }

  async getAuthenticatedUserAliasUserMe(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/user/me", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getAllProducts(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/products", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getProductsPaginated(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/products", vars, env));
    url.searchParams.set("limit", resolveTemplate("{{env.pageLimit}}", vars, env));
    url.searchParams.set("skip", resolveTemplate("{{env.pageSkip}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getProductsSorted(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/products", vars, env));
    url.searchParams.set("sortBy", resolveTemplate("price", vars, env));
    url.searchParams.set("order", resolveTemplate("asc", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getProductsFieldSelection(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/products", vars, env));
    url.searchParams.set("select", resolveTemplate("title,price,category", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getProductsSimulateDelayPerfTesting(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/products", vars, env));
    url.searchParams.set("delay", resolveTemplate("{{env.simulatedDelayMs}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getProductById(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/products/{{env.productId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async searchProducts(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/products/search", vars, env));
    url.searchParams.set("q", resolveTemplate("{{env.searchQuery}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getProductCategories(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/products/categories", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getProductCategoryList(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/products/category-list", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getProductsByCategory(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/products/category/{{env.productCategory}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async addNewProduct(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/products/add", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.post(url.toString(), { headers, data: resolveTemplate("{\n  \"title\": \"{{env.newProductTitle}}\",\n  \"description\": \"Product description\",\n  \"price\": 19.99,\n  \"discountPercentage\": 5.0,\n  \"rating\": 4.5,\n  \"stock\": 50,\n  \"category\": \"stationery\",\n  \"brand\": \"BMW\",\n  \"tags\": [\n    \"pencil\",\n    \"writing\"\n  ],\n  \"sku\": \"BMW001\",\n  \"weight\": 0.1,\n  \"dimensions\": {\n    \"width\": 1.0,\n    \"height\": 20.0,\n    \"depth\": 1.0\n  },\n  \"warrantyInformation\": \"1 year warranty\",\n  \"shippingInformation\": \"Ships in 1 week\",\n  \"availabilityStatus\": \"In Stock\",\n  \"returnPolicy\": \"30 days return policy\",\n  \"minimumOrderQuantity\": 1\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "POST", url.toString(), body);
    return {};
  }

  async updateProductPUT(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/products/{{env.productId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.put(url.toString(), { headers, data: resolveTemplate("{\n  \"title\": \"{{env.newProductTitle}} +1\"\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "PUT", url.toString(), body);
    return {};
  }

  async updateProductPATCH(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/products/{{env.productId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.patch(url.toString(), { headers, data: resolveTemplate("{\n  \"price\": 24.99\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "PATCH", url.toString(), body);
    return {};
  }

  async deleteProduct(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/products/{{env.productId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.delete(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "DELETE", url.toString(), body);
    return {};
  }

  async getAllCarts(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/carts", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getCartsPaginated(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/carts", vars, env));
    url.searchParams.set("limit", resolveTemplate("{{env.pageLimit}}", vars, env));
    url.searchParams.set("skip", resolveTemplate("{{env.pageSkip}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getCartById(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/carts/{{env.cartId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getCartsByUserId(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/carts/user/{{userId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async addNewCart(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/carts/add", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.post(url.toString(), { headers, data: resolveTemplate("{\n  \"userId\": \"{{userId}}\",\n  \"products\": [\n    {\n      \"id\": 144,\n      \"quantity\": 4\n    },\n    {\n      \"id\": 98,\n      \"quantity\": 1\n    }\n  ]\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "POST", url.toString(), body);
    return {};
  }

  async updateCart(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/carts/{{env.cartId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.put(url.toString(), { headers, data: resolveTemplate("{\n  \"merge\": true,\n  \"products\": [\n    {\n      \"id\": 1,\n      \"quantity\": 1\n    }\n  ]\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "PUT", url.toString(), body);
    return {};
  }

  async deleteCart(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/carts/{{env.cartId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.delete(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "DELETE", url.toString(), body);
    return {};
  }

  async getAllRecipes(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/recipes", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getRecipesPaginated(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/recipes", vars, env));
    url.searchParams.set("limit", resolveTemplate("{{env.pageLimit}}", vars, env));
    url.searchParams.set("skip", resolveTemplate("{{env.pageSkip}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getRecipesSorted(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/recipes", vars, env));
    url.searchParams.set("sortBy", resolveTemplate("name", vars, env));
    url.searchParams.set("order", resolveTemplate("asc", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getRecipesFieldSelection(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/recipes", vars, env));
    url.searchParams.set("select", resolveTemplate("name,cuisine,difficulty", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getRecipeById(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/recipes/{{env.recipeId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async searchRecipes(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/recipes/search", vars, env));
    url.searchParams.set("q", resolveTemplate("{{env.searchQuery}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getRecipeTags(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/recipes/tags", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getRecipesByTag(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/recipes/tag/{{env.recipeTag}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getRecipesByMealType(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/recipes/meal-type/{{env.mealType}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async addNewRecipe(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/recipes/add", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.post(url.toString(), { headers, data: resolveTemplate("{\n  \"name\": \"Tasty Pizza\",\n  \"ingredients\": [\n    \"Pizza dough\",\n    \"Tomato sauce\",\n    \"Mozzarella cheese\"\n  ],\n  \"instructions\": [\n    \"Preheat oven\",\n    \"Add toppings\",\n    \"Bake\"\n  ],\n  \"prepTimeMinutes\": 20,\n  \"cookTimeMinutes\": 15,\n  \"servings\": 4,\n  \"difficulty\": \"Easy\",\n  \"cuisine\": \"Italian\",\n  \"caloriesPerServing\": 300,\n  \"tags\": [\n    \"Pizza\",\n    \"Italian\"\n  ],\n  \"mealType\": [\n    \"Dinner\"\n  ]\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "POST", url.toString(), body);
    return {};
  }

  async updateRecipePUT(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/recipes/{{env.recipeId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.put(url.toString(), { headers, data: resolveTemplate("{\n  \"name\": \"Updated Recipe Name\",\n  \"difficulty\": \"Medium\",\n  \"caloriesPerServing\": 350\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "PUT", url.toString(), body);
    return {};
  }

  async updateRecipePATCH(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/recipes/{{env.recipeId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.patch(url.toString(), { headers, data: resolveTemplate("{\n  \"servings\": 6\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "PATCH", url.toString(), body);
    return {};
  }

  async deleteRecipe(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/recipes/{{env.recipeId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.delete(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "DELETE", url.toString(), body);
    return {};
  }

  async getAllUsers(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/users", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getUsersPaginated(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/users", vars, env));
    url.searchParams.set("limit", resolveTemplate("{{env.pageLimit}}", vars, env));
    url.searchParams.set("skip", resolveTemplate("{{env.pageSkip}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getUsersSorted(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/users", vars, env));
    url.searchParams.set("sortBy", resolveTemplate("firstName", vars, env));
    url.searchParams.set("order", resolveTemplate("asc", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getUsersFieldSelection(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/users", vars, env));
    url.searchParams.set("select", resolveTemplate("firstName,lastName,age", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getUserById(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/users/{{userId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async searchUsers(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/users/search", vars, env));
    url.searchParams.set("q", resolveTemplate("{{env.searchQuery}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async filterUsers(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/users/filter", vars, env));
    url.searchParams.set("key", resolveTemplate("{{env.filterKey}}", vars, env));
    url.searchParams.set("value", resolveTemplate("{{env.filterValue}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getUserSCarts(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/users/{{userId}}/carts", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getUserSPosts(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/users/{{userId}}/posts", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getUserSTodos(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/users/{{userId}}/todos", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async addNewUser(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/users/add", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.post(url.toString(), { headers, data: resolveTemplate("{\n  \"firstName\": \"{{env.newUserFirstName}}\",\n  \"lastName\": \"{{env.newUserLastName}}\",\n  \"age\": 25\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "POST", url.toString(), body);
    return {};
  }

  async updateUserPUT(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/users/{{userId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.put(url.toString(), { headers, data: resolveTemplate("{\n  \"lastName\": \"{{env.newUserLastName}}\"\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "PUT", url.toString(), body);
    return {};
  }

  async updateUserPATCH(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/users/{{userId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.patch(url.toString(), { headers, data: resolveTemplate("{\n  \"email\": \"{{env.newUserEmail}}\"\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "PATCH", url.toString(), body);
    return {};
  }

  async deleteUser(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/users/{{userId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.delete(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "DELETE", url.toString(), body);
    return {};
  }

  async getAllPosts(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/posts", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getPostsPaginated(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/posts", vars, env));
    url.searchParams.set("limit", resolveTemplate("{{env.pageLimit}}", vars, env));
    url.searchParams.set("skip", resolveTemplate("{{env.pageSkip}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getPostsSorted(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/posts", vars, env));
    url.searchParams.set("sortBy", resolveTemplate("title", vars, env));
    url.searchParams.set("order", resolveTemplate("asc", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getPostsFieldSelection(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/posts", vars, env));
    url.searchParams.set("select", resolveTemplate("title,userId,reactions", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getPostById(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/posts/{{env.postId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async searchPosts(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/posts/search", vars, env));
    url.searchParams.set("q", resolveTemplate("{{env.searchQuery}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getPostsByUserId(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/posts/user/{{userId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getCommentsForPost(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/posts/{{env.postId}}/comments", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getPostTags(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/posts/tags", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getPostTagList(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/posts/tag-list", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getPostsByTag(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/posts/tag/{{env.postTag}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async addNewPost(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/posts/add", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.post(url.toString(), { headers, data: resolveTemplate("{\n  \"title\": \"{{env.newPostTitle}}\",\n  \"body\": \"Post content goes here.\",\n  \"userId\": \"{{userId}}\",\n  \"tags\": [\n    \"general\"\n  ]\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "POST", url.toString(), body);
    return {};
  }

  async updatePostPUT(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/posts/{{env.postId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.put(url.toString(), { headers, data: resolveTemplate("{\n  \"title\": \"{{env.newPostTitle}} (updated)\"\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "PUT", url.toString(), body);
    return {};
  }

  async updatePostPATCH(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/posts/{{env.postId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.patch(url.toString(), { headers, data: resolveTemplate("{\n  \"views\": 500\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "PATCH", url.toString(), body);
    return {};
  }

  async deletePost(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/posts/{{env.postId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.delete(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "DELETE", url.toString(), body);
    return {};
  }

  async getAllComments(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/comments", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getCommentsPaginated(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/comments", vars, env));
    url.searchParams.set("limit", resolveTemplate("{{env.pageLimit}}", vars, env));
    url.searchParams.set("skip", resolveTemplate("{{env.pageSkip}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getCommentById(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/comments/{{env.commentId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getCommentsByPostId(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/comments/post/{{env.postId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async addNewComment(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/comments/add", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.post(url.toString(), { headers, data: resolveTemplate("{\n  \"body\": \"{{env.newCommentBody}}\",\n  \"postId\": \"{{env.postId}}\",\n  \"userId\": \"{{userId}}\"\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "POST", url.toString(), body);
    return {};
  }

  async updateCommentPUT(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/comments/{{env.commentId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.put(url.toString(), { headers, data: resolveTemplate("{\n  \"body\": \"{{env.newCommentBody}} (edited)\"\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "PUT", url.toString(), body);
    return {};
  }

  async updateCommentPATCH(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/comments/{{env.commentId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.patch(url.toString(), { headers, data: resolveTemplate("{\n  \"likes\": 10\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "PATCH", url.toString(), body);
    return {};
  }

  async deleteComment(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/comments/{{env.commentId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.delete(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "DELETE", url.toString(), body);
    return {};
  }

  async getAllTodos(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/todos", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getTodosPaginated(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/todos", vars, env));
    url.searchParams.set("limit", resolveTemplate("{{env.pageLimit}}", vars, env));
    url.searchParams.set("skip", resolveTemplate("{{env.pageSkip}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getTodoById(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/todos/{{env.todoId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getRandomTodo(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/todos/random", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getTodosByUserId(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/todos/user/{{userId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async addNewTodo(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/todos/add", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.post(url.toString(), { headers, data: resolveTemplate("{\n  \"todo\": \"{{env.newTodoText}}\",\n  \"completed\": false,\n  \"userId\": \"{{userId}}\"\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "POST", url.toString(), body);
    return {};
  }

  async updateTodoPUT(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/todos/{{env.todoId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.put(url.toString(), { headers, data: resolveTemplate("{\n  \"completed\": true\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "PUT", url.toString(), body);
    return {};
  }

  async updateTodoPATCH(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/todos/{{env.todoId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.patch(url.toString(), { headers, data: resolveTemplate("{\n  \"completed\": false\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "PATCH", url.toString(), body);
    return {};
  }

  async deleteTodo(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/todos/{{env.todoId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.delete(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "DELETE", url.toString(), body);
    return {};
  }

  async getAllQuotes(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/quotes", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getQuotesPaginated(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/quotes", vars, env));
    url.searchParams.set("limit", resolveTemplate("{{env.pageLimit}}", vars, env));
    url.searchParams.set("skip", resolveTemplate("{{env.pageSkip}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getQuoteById(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/quotes/{{env.quoteId}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async getRandomQuote(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/quotes/random", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async generate2FATOTPCode(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/2fa", vars, env));
    url.searchParams.set("key", resolveTemplate("{{env.totpSecret}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async createCustomMockResponse(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/c/generate", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.post(url.toString(), { headers, data: resolveTemplate("{\n  \"json\": {\n    \"message\": \"Hello from my custom API\"\n  },\n  \"method\": \"GET\"\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "POST", url.toString(), body);
    return {};
  }

  async generateSquareImage(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/image/{{env.imageSize}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async generateSizedImage(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/image/{{env.imageWidth}}x{{env.imageHeight}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async generateImageWithBackgroundColor(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/image/{{env.imageWidth}}x{{env.imageHeight}}/{{env.imageBgColor}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async generateImageWithTextColors(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/image/{{env.imageWidth}}x{{env.imageHeight}}/{{env.imageBgColor}}/{{env.imageTextColor}}", vars, env));
    url.searchParams.set("text", resolveTemplate("{{env.imageText}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async generateImageCustomFormat(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/image/{{env.imageWidth}}x{{env.imageHeight}}", vars, env));
    url.searchParams.set("type", resolveTemplate("webp", vars, env));
    url.searchParams.set("text", resolveTemplate("{{env.imageText}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async generateIdenticon(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/icon/{{env.iconSeed}}/{{env.imageSize}}", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async mock200OKGET(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/http/200", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.get(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "GET", url.toString(), body);
    return {};
  }

  async mock201CreatedPOST(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/http/201", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.post(url.toString(), { headers, data: resolveTemplate("{\n  \"example\": \"payload\"\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "POST", url.toString(), body);
    return {};
  }

  async mock200OKPUT(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/http/200", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.put(url.toString(), { headers, data: resolveTemplate("{\n  \"example\": \"payload\"\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "PUT", url.toString(), body);
    return {};
  }

  async mock200OKPATCH(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/http/200", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    if (headers["Content-Type"] === undefined) headers["Content-Type"] = "application/json";
    const res = await request.patch(url.toString(), { headers, data: resolveTemplate("{\n  \"example\": \"payload\"\n}", vars, env) });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "PATCH", url.toString(), body);
    return {};
  }

  async mock200OKDELETE(request: APIRequestContext, vars: Record<string, string>): Promise<Record<string, string>> {
    const url = new URL(resolveTemplate("{{env.baseUrl}}/http/200", vars, env));
    const headers: Record<string, string> = {};
    headers["Content-Type"] = resolveTemplate("application/json", vars, env);
    headers["Authorization"] = resolveTemplate("Bearer {{bearerToken}}", vars, env);
    const res = await request.delete(url.toString(), { headers });
    const body: unknown = await res.json().catch(() => null);
    assertStatus(res.status(), [], "DELETE", url.toString(), body);
    return {};
  }
}
