import { verify } from "node:crypto";
import { WP_TAGS } from "./wp-cache.js";

const ALLOWED_TAGS = new Set(Object.values(WP_TAGS));
const SLUG_TAG = /^wp:(?:post|member):(?:[A-Za-z0-9._~-]|%[A-F0-9]{2})+$/;
export const MAX_WEBHOOK_BYTES = 16384;
const MAX_TAGS = 64;
const TIMESTAMP_TOLERANCE = 300;

function isAllowedTag(tag) {
  return typeof tag === "string" && tag.length <= 256 &&
    (ALLOWED_TAGS.has(tag) || SLUG_TAG.test(tag));
}

export function verifyWordPressWebhook(body, timestamp, signature, publicKey, now = Date.now()) {
  if (typeof body !== "string" || Buffer.byteLength(body) > MAX_WEBHOOK_BYTES) {
    return { status: 413, error: "Payload too large" };
  }
  if (!/^\d{10}$/.test(timestamp ?? "") ||
      Math.abs(Math.floor(now / 1000) - Number(timestamp)) > TIMESTAMP_TOLERANCE ||
      !/^[A-Za-z0-9+/]+={0,2}$/.test(signature ?? "") || signature.length > 1024) {
    return { status: 401, error: "Invalid signature or timestamp" };
  }

  try {
    const bytes = Buffer.from(signature, "base64");
    if (bytes.toString("base64") !== signature ||
        !verify("sha256", Buffer.from(timestamp + "." + body, "utf8"), publicKey, bytes)) {
      return { status: 401, error: "Invalid signature or timestamp" };
    }
  } catch {
    return { status: 401, error: "Invalid signature or timestamp" };
  }

  let payload;
  try {
    payload = JSON.parse(body);
  } catch {
    return { status: 400, error: "Invalid JSON" };
  }
  if (!payload || payload.version !== 1) {
    return { status: 400, error: "Unsupported event version" };
  }
  // An authenticated probe verifies the connection without invalidating any cache.
  if (payload.probe === true && payload.tags === undefined) {
    return { status: 200, probe: true, tags: [] };
  }
  if (!Array.isArray(payload.tags) || payload.tags.length === 0 ||
      payload.tags.length > MAX_TAGS || !payload.tags.every(isAllowedTag)) {
    return { status: 400, error: "Invalid cache tags" };
  }
  return { status: 200, tags: [...new Set(payload.tags)] };
}
