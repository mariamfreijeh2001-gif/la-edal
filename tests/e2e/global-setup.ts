import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Resets the demo store before a run so repeated test orders never sell the
 * catalogue out. The running server reloads the file by modification time.
 * Set E2E_KEEP_STORE=1 to skip (for example against a shared server).
 */
export default async function globalSetup() {
  if (process.env.E2E_KEEP_STORE) return;
  const dir = path.resolve(".data");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, "store.json"), JSON.stringify({ version: 2, orders: [], subscribers: [], enquiries: [], settings: null, content: null, productOverrides: {}, stock: {}, categoryOverrides: {}, collectionOverrides: {}, discounts: [], movements: [], audit: [], notifications: [] }, null, 2));
}
