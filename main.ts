// Entry ini untuk bounty harian make.fun: empat postingan X dari @cryitqgvr yang masing-masing
// membalas atau mengutip postingan terbaru @makefunai, plus like ke keempat postingan pool itu.
// Tugas program ini sederhana saja: mengambil daftar alamat postingan dari POSTS.json di root
// repo lalu menyalinnya ke folder output grader, supaya rumah bisa memeriksa alamat-alamat itu.
// Program tidak menulis postingan apa pun — postingan sudah dibuat dan diterbitkan di X lebih
// dulu, program hanya mengantarkan daftarnya ke tempat yang diharapkan grader.
// A working entry for a make.fun boost-posts bounty (Node 22, standard library only): it copies POSTS.json from the
// repository root to /output/POSTS.json and exits 0, which is all the program has to do. The entry is the posts
// themselves: posts of your own on X, all from one account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai, make.fun or @makefunai and your play code in each one's own words; the
// house reads POSTS.json from the repository, and their reposts, quotes and likes from X. Nothing this program writes is scored.
//
// The POSTS.json this starter ships holds a placeholder address, so the house refuses it as it stands, before grading.
// Replace it with your posts' addresses before you submit.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });

// Periksa dulu isi POSTS.json sebelum disalin: harus berupa objek dengan daftar "posts"
// berisi 1 sampai 4 alamat postingan X. Kalau bentuknya tidak sesuai, berhenti dengan
// pesan yang jelas alih-alih menyalin berkas yang rusak ke output.
const rawPosts = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
let parsed: unknown;
try {
  parsed = JSON.parse(rawPosts);
} catch {
  console.error('POSTS.json is not valid JSON.');
  process.exit(1);
}
const posts = (parsed as { posts?: unknown }).posts;
const looksLikePostUrl = (value: unknown): value is string =>
  typeof value === 'string' && /^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(value);
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4 || !posts.every(looksLikePostUrl)) {
  console.error('POSTS.json must list between 1 and 4 X post URLs under "posts".');
  process.exit(1);
}
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
