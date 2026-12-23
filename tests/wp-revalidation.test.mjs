import assert from "node:assert/strict";
import { generateKeyPairSync, sign } from "node:crypto";
import test from "node:test";
import { postCacheTag, memberCacheTag } from "../lib/wp-cache.js";
import { verifyWordPressWebhook, MAX_WEBHOOK_BYTES } from "../lib/wp-revalidation.js";

const { publicKey, privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const now = Date.now();
const timestamp = String(Math.floor(now / 1000));
function packet(payload, time = timestamp) {
  const body = JSON.stringify(payload);
  return { body, time, signature: sign("sha256", Buffer.from(time + "." + body), privateKey).toString("base64") };
}
function verifyPacket(p) {
  return verifyWordPressWebhook(p.body, p.time, p.signature, publicKey, now);
}

test("signed WordPress batches deduplicate tags and authenticate encoded slugs", () => {
  assert.equal(postCacheTag("%d0%b0"), "wp:post:%D0%B0");
  assert.equal(memberCacheTag("д-р-иванов"), "wp:member:%D0%B4-%D1%80-%D0%B8%D0%B2%D0%B0%D0%BD%D0%BE%D0%B2");
  const tags = ["wp:posts", "wp:post:%D0%B0", "wp:posts"];
  assert.deepEqual(verifyPacket(packet({ version: 1, tags })), { status: 200, tags: ["wp:posts", "wp:post:%D0%B0"] });
});
test("signed probe does not invalidate content", () => {
  assert.deepEqual(verifyPacket(packet({ version: 1, probe: true })), { status: 200, probe: true, tags: [] });
});
test("tampered, missing, expired and future signatures are refused", () => {
  const p = packet({ version: 1, tags: ["wp:posts"] });
  assert.equal(verifyPacket({ ...p, body: JSON.stringify({ version: 1, tags: ["wp:members"] }) }).status, 401);
  assert.equal(verifyPacket({ ...p, signature: "" }).status, 401);
  assert.equal(verifyPacket(packet({ version: 1, tags: ["wp:posts"] }, String(Number(timestamp) - 301))).status, 401);
  assert.equal(verifyPacket(packet({ version: 1, tags: ["wp:posts"] }, String(Number(timestamp) + 301))).status, 401);
  const foreign = generateKeyPairSync("rsa", { modulusLength: 2048 });
  assert.equal(verifyPacket({ ...p, signature: sign("sha256", Buffer.from(p.time + "." + p.body), foreign.privateKey).toString("base64") }).status, 401);
});
test("only the public-content tag contract is accepted", () => {
  for (const tags of [[], ["/"], ["wp:applications"], ["wp:post:"], ["wp:post:bad/slug"], Array(65).fill("wp:posts")]) {
    assert.equal(verifyPacket(packet({ version: 1, tags })).status, 400);
  }
  assert.equal(verifyPacket(packet({ version: 2, tags: ["wp:posts"] })).status, 400);
  assert.equal(verifyWordPressWebhook("x".repeat(MAX_WEBHOOK_BYTES + 1), timestamp, "", publicKey, now).status, 413);
});
