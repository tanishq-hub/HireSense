import { getToken } from "./token";

/**
 * Returns true if there is a stored session token.
 * Extend this with real expiry/JWT validation if the token format supports it.
 */
export async function isSessionValid(): Promise<boolean> {
  const token = await getToken();
  return !!token;
}
