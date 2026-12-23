import { revalidateTag } from "next/cache";
import { MAX_WEBHOOK_BYTES, verifyWordPressWebhook } from "../../../lib/wp-revalidation";
import { WORDPRESS_REVALIDATION_PUBLIC_KEY } from "../../../lib/wp-revalidation-key";

export const runtime = "nodejs";

export async function POST(request) {
  const size = Number(request.headers.get("content-length"));
  if (size > MAX_WEBHOOK_BYTES) {
    return Response.json({ error: "Payload too large" }, { status: 413 });
  }
  const body = await request.text();
  const result = verifyWordPressWebhook(
    body,
    request.headers.get("x-zib-revalidate-timestamp"),
    request.headers.get("x-zib-revalidate-signature"),
    WORDPRESS_REVALIDATION_PUBLIC_KEY
  );

  if (result.status !== 200) {
    return Response.json({ error: result.error }, { status: result.status });
  }
  if (result.probe) {
    return Response.json({ ok: true, probe: true });
  }
  for (const tag of result.tags) {
    revalidateTag(tag);
  }
  return Response.json({ revalidated: true, count: result.tags.length });
}
