import Image from "next/image";
import Link from "next/link";
import { WP_CACHE_TTL, WP_TAGS } from "../../lib/wp-cache";
import { getPostCardExcerpt } from "../../lib/excerpt";
import {
  getBlogAliasCanonicalPath,
  parsePageParam,
} from "../../lib/category-routing";

export const revalidate = 3600;

export async function generateMetadata({ searchParams }) {
  const currentPage = parsePageParam((await searchParams)?.page);
  const canonical = getBlogAliasCanonicalPath(currentPage);

  return {
    title: "Здравни статии на разбираем език – Здраве и Болест",
    description:
      "Статии за заболявания, симптоми, лечение и профилактика. Актуална здравна информация, написана от специалисти.",
    alternates: {
      canonical,
    },
    openGraph: {
      title: "Здравни статии на разбираем език – Здраве и Болест",
      description:
        "Статии за заболявания, симптоми, лечение и профилактика. Актуална здравна информация, написана от специалисти.",
      url: canonical,
      locale: "bg_BG",
      type: "website",
    },
  };
}

export default async function Blog({ searchParams }) {
  const currentPage = parsePageParam((await searchParams)?.page);
  const perPage = 9;

  const response = await fetch(
    `https://zdraveibolest.admin-panels.com/wp-json/wp/v2/posts?page=${currentPage}&per_page=${perPage}&categories=19&_fields=id,yoast_head_json.description,yoast_head_json.og_image,date,slug,title,content.rendered,excerpt`,
    {
      next: { revalidate: WP_CACHE_TTL, tags: [WP_TAGS.posts, WP_TAGS.assets] },
    }
  );

  if (!response.ok) {
    return (
      <p className="text-gray-600 text-center mt-10">
        Неуспешно зареждане на публикации!
      </p>
    );
  }

  const posts = await response.json();
  const totalPagesHeader = response.headers.get("x-wp-totalpages");
  const totalPages = Number(totalPagesHeader) || 1;

  return (
    <>
      {currentPage > 1 && (
        <link
          rel="prev"
          href={getBlogAliasCanonicalPath(currentPage - 1)}
        />
      )}
      {currentPage < totalPages && (
        <link
          rel="next"
          href={getBlogAliasCanonicalPath(currentPage + 1)}
        />
      )}

      <div className="bg-white">
        <div className="mx-auto max-w-10/10 py-0 sm:px-6 sm:py-0 lg:px-0">
          <div className="relative isolate overflow-hidden bg-gray-900 px-6 py-12 text-center shadow-2xl sm:px-12">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Здравна информация
              </h1>
            </div>
            <svg
              viewBox="0 0 1024 1024"
              aria-hidden="true"
              className="absolute -top-50 left-1/2 -z-10 size-[64rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]"
            >
              <circle
                r={512}
                cx={512}
                cy={512}
                fill="url(#827591b1-ce8c-4110-b064-7cb85a0b1217)"
                fillOpacity="0.7"
              />
              <defs>
                <radialGradient id="827591b1-ce8c-4110-b064-7cb85a0b1217">
                  <stop stopColor="#129160" />
                  <stop offset={1} stopColor="#129160" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
      <div className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {posts.length > 0 ? (
            <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
              {posts.map((post) => (
                <Link href={`/blog/${post.slug}`} key={post.id} prefetch={true}>
                  <article className="flex flex-col items-start justify-between">
                    <div className="relative w-full">
                      <Image
                        width={380}
                        height={250}
                        alt=""
                        src={
                          post.yoast_head_json?.og_image?.[0]?.url ||
                          "/placeholder.webp"
                        }
                        className="aspect-video w-full rounded-2xl bg-gray-100 object-cover sm:aspect-2/1 lg:aspect-3/2"
                      />
                      <div className="absolute inset-0 rounded-2xl ring-1 ring-gray-900/10 ring-inset" />
                    </div>
                    <div className="max-w-xl">
                      <div className="mt-8 flex items-center gap-x-4 text-xs">
                        <time dateTime={post.date} className="text-gray-500">
                          {new Date(post.date).toLocaleDateString()}
                        </time>
                      </div>
                      <div className="group relative">
                        <h3 className="mt-3 text-lg/6 font-semibold text-gray-900 group-hover:text-gray-600">
                          {post.title.rendered}
                        </h3>
                        <p className="mt-5 line-clamp-3 text-sm/6 text-gray-600">
                          {getPostCardExcerpt(post)}
                        </p>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 text-center mt-10">
              Няма намерени публикации.
            </p>
          )}
          <nav className="mt-10 flex justify-center" aria-label="Странициране">
            {currentPage > 1 && (
              <Link
                href={`/blog?page=${currentPage - 1}`}
                className="px-4 py-2 mx-2 bg-gray-200 rounded-md"
                prefetch={true}
                rel="prev"
              >
                Предишна
              </Link>
            )}
            <span className="px-4 py-2 mx-2">
              Страница {currentPage} от {totalPages}
            </span>
            {currentPage < totalPages && (
              <Link
                href={`/blog?page=${currentPage + 1}`}
                className="px-4 py-2 mx-2 bg-gray-200 rounded-md"
                prefetch={true}
                rel="next"
              >
                Следваща
              </Link>
            )}
          </nav>
        </div>
      </div>
    </>
  );
}
