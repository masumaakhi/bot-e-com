import { GraphQLClient } from "graphql-request";
import nhost from "./nhost";

export function getGraphQLClient() {
  const token = nhost.auth.getAccessToken();
  return new GraphQLClient(nhost.graphql.httpUrl, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
}

// Admin client with admin secret (for server-side operations)
export function getAdminGraphQLClient() {
  const adminSecret = process.env.NHOST_ADMIN_SECRET;
  return new GraphQLClient(nhost.graphql.httpUrl, {
    headers: adminSecret
      ? { "x-hasura-admin-secret": adminSecret }
      : {},
  });
}
