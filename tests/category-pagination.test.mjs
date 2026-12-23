import assert from "node:assert/strict";
import test from "node:test";
import { getCategoryPostPage } from "../services/categories.js";

function pageResponse(posts, totalPages) {
  return new Response(JSON.stringify(posts), {
    headers: { "x-wp-totalpages": String(totalPages) },
  });
}

function invalidPageResponse() {
  return new Response(JSON.stringify({ code: "rest_post_invalid_page_number" }), { status: 400 });
}

test("category cards request only one page and retain the WordPress total", async (t) => {
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls.push({ params: new URL(url).searchParams, options });
    return pageResponse([{ id: 21 }], 9);
  });
  const result = await getCategoryPostPage(19, 2);
  assert.deepEqual(result, { posts: [{ id: 21 }], totalPages: 9, currentPage: 2 });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].params.get("categories"), "19");
  assert.equal(calls[0].params.get("page"), "2");
  assert.equal(calls[0].params.get("per_page"), "9");
  assert.equal(calls[0].params.get("_embed"), "wp:featuredmedia");
  assert.match(calls[0].params.get("_fields"), /content\.rendered/);
  assert.match(calls[0].params.get("_fields"), /yoast_head_json\.og_image/);
  assert.equal(calls[0].options.next.revalidate, 3600);
  assert.deepEqual(calls[0].options.next.tags, ["wp:posts", "wp:assets"]);
});

test("out-of-range page preserves the existing last-page behavior", async (t) => {
  const requests = [];
  t.mock.method(globalThis, "fetch", async (url) => {
    const page = new URL(url).searchParams.get("page");
    requests.push(page);
    if (page === "99") return invalidPageResponse();
    return pageResponse([{ id: Number(page) }], 3);
  });
  const result = await getCategoryPostPage(19, 99);
  assert.deepEqual(result, { posts: [{ id: 3 }], totalPages: 3, currentPage: 3 });
  assert.deepEqual(requests, ["99", "1", "3"]);
});

test("empty categories keep a single empty page", async (t) => {
  t.mock.method(globalThis, "fetch", async (url) => {
    return new URL(url).searchParams.get("page") === "1"
      ? pageResponse([], 0)
      : invalidPageResponse();
  });
  assert.deepEqual(await getCategoryPostPage(20, 2), { posts: [], totalPages: 1, currentPage: 1 });
});
