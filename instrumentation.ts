import { getJwtSecret } from "./lib/auth/secret";

export async function register() {
  getJwtSecret();
}
