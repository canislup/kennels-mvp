import "server-only";

export function getJwtSecret(): Uint8Array {
  // 1) read process.env.JWT_SECRET into a variable
  const secret = process.env.JWT_SECRET;

  // 2) if it's missing or shorter than 32 characters, throw an error
  if (!secret || secret.length < 32) {
    throw new Error("Missing or invalid JWT_SECRET environment variable.");
  }
  // 3) return the secret encoded as a Uint8Array using TextEncoder
  return new TextEncoder().encode(secret);
}
