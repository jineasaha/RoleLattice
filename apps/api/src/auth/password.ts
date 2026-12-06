import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

const N = 1 << 17;
const r = 8;
const p = 1;
const length = 64;

function derive(password: string, salt: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(
      password,
      salt,
      length,
      { N, r, p, maxmem: 256 * 1024 * 1024 },
      (error, key) => {
        if (error) reject(error);
        else resolve(key);
      },
    );
  });
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const key = await derive(password, salt);
  return `scrypt$${N}$${r}$${p}$${salt}$${key.toString("hex")}`;
}

export async function verifyPassword(
  password: string,
  encoded: string,
): Promise<boolean> {
  const [algorithm, cost, blockSize, parallelism, salt, expectedHex] =
    encoded.split("$");
  if (
    algorithm !== "scrypt" ||
    !salt ||
    !expectedHex ||
    Number(cost) !== N ||
    Number(blockSize) !== r ||
    Number(parallelism) !== p
  )
    return false;
  const expected = Buffer.from(expectedHex, "hex");
  if (expected.length !== length) return false;
  const actual = await derive(password, salt);
  return timingSafeEqual(actual, expected);
}
