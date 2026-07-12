// Auto-generated from saved DB query definitions — regenerated whenever "DbQueries" queries change. Do not edit by hand.
import env from '@support/env';
import { bindParams, getByPath, getConnection } from './_runtime.salesforce-soql';

export class DbQueries {
  async findAccountsUsingSOQL(vars: Record<string, string>): Promise<Record<string, string>> {
    const { text } = bindParams("SELECT Account.Id, Account.Name, Account.Type, Account.ParentId FROM Account WHERE Name = 'Edge Communications'", vars, env);
    const conn = await getConnection("DB_ACTIVE_SALESFORCE_SOQL_SALESFORCE_");
    const result = await conn.query(text);
    const row = result.records[0] as Record<string, unknown> | undefined;
    return {
      "db.Name": String(getByPath(row, "Name") ?? ""),
    };
  }
}
