// Wipes all app content (notes, taxonomy, media) while keeping the admin
// account so you can log back in. Run with: pnpm db:wipe
import { config } from "dotenv";
import { expand } from "dotenv-expand";
import postgres from "postgres";
import readline from "node:readline";

expand(config());

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set.");
  process.exit(1);
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const answer = await new Promise((resolve) =>
  rl.question(
    "This deletes ALL notes, categories, tags, and media (auth is kept). Type 'wipe' to confirm: ",
    resolve,
  ),
);
rl.close();

if (answer.trim() !== "wipe") {
  console.log("Aborted.");
  process.exit(0);
}

const sql = postgres(url, { prepare: false });

// Order respects foreign keys; auth tables (user/session/account) are untouched.
await sql`delete from related_content`;
await sql`delete from content_tags`;
await sql`delete from problem_metadata`;
await sql`delete from content_items`;
await sql`delete from categories`;
await sql`delete from tags`;
await sql`delete from media`;

console.log("Wiped all content, taxonomy, and media. Admin account kept.");
await sql.end();
process.exit(0);
