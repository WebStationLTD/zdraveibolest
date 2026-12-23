import { getPostBySlug } from "../../../services/posts";
import { getServices } from "../../../services/services";
import BlogPostContent from "../../../components/BlogPostContent";
import StickyRegistrationBox from "../../../components/StickyRegistrationBox";
import HealthyVolunteerForm from "../../../components/HealthyVolunteerForm";
import HerpesTrialInvite from "../../../components/HerpesTrialInvite";
import JsonLd from "../../../components/JsonLd";
import {
  buildArticleFaqSchema,
  buildBlogArticleSchema,
  getBlogCanonicalPath,
} from "../../../lib/schema";
import { extractYoastFaq } from "../../../lib/yoast-faq";
import { getSiteUrl } from "../../../lib/site";
import { isPaywallEnabled } from "../../../lib/paywall";
import WpBlockStyles from "../../../components/WpBlockStyles";

export const revalidate = 3600;

// Generate article pages on demand, avoiding a full WordPress crawl during deployment.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post || post.length === 0) {
    return {
      title: "Статия не е намерена",
    };
  }

  const meta = post[0].yoast_head_json;
  const ogImage =
    meta?.og_image && meta.og_image.length > 0 ? meta.og_image[0].url : "";

  // Clean up title - remove old site name suffix
  const cleanTitle = meta?.title 
    ? meta.title.replace(' | NextLevel Services', '').replace(' - NextLevel Services', '').trim()
    : post[0].title.rendered;
  
  // Fallback to content excerpt if Yoast description is empty
  const cleanDescription = meta?.description || 
    post[0].content?.rendered
      ?.replace(/<[^>]+>/g, '') // Remove HTML tags
      ?.substring(0, 155) // Max 155 characters
      ?.trim() + '...' || 
    "Научете повече за това заболяване и лечението му.";

  const canonical = getBlogCanonicalPath(slug, meta?.canonical);

  return {
    title: cleanTitle,
    description: cleanDescription,
    alternates: {
      canonical,
    },
    openGraph: {
      title: cleanTitle,
      description: cleanDescription,
      url: canonical,
      siteName: "Здраве и Болест",
      images: ogImage ? [{ url: ogImage, width: 1200, height: 630 }] : [],
      locale: "bg_BG",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: cleanTitle,
      description: cleanDescription,
      images: ogImage ? [ogImage] : [],
    },
  };
}

export default async function PostPage({ params }) {
  try {
    const { slug } = await params;
    const paywallEnabled = isPaywallEnabled();
    const [post, therapeuticAreas] = await Promise.all([
      getPostBySlug(slug),
      paywallEnabled ? getServices() : Promise.resolve([]),
    ]);

    if (!post || post.length === 0) {
      throw new Error("Post not found");
    }

    const meta = post[0].yoast_head_json;
    const ogImage =
      meta?.og_image && meta.og_image.length > 0 ? meta.og_image[0].url : "";

    // Tag ID 27: layout (form + hide capsule); also public when paywall is on
    const hasHealthyVolunteerTag = Array.isArray(post[0].tags) && post[0].tags.includes(27);

    const articleSchema = buildBlogArticleSchema({
      post: post[0],
      slug,
      isPublicPost: hasHealthyVolunteerTag,
    });
    const faqItems = extractYoastFaq(post[0].content.rendered);
    const faqSchema = faqItems.length
      ? buildArticleFaqSchema(faqItems, `${getSiteUrl()}/blog/${slug}`)
      : null;

    return (
      <>
        <WpBlockStyles />
        <JsonLd id="article-schema" data={articleSchema} />
        {faqSchema ? <JsonLd id="faq-schema" data={faqSchema} /> : null}
        <div className="bg-white">
          <div className="mx-auto max-w-10/10 py-0 sm:px-6 sm:py-0 lg:px-0">
            <div className="relative isolate overflow-hidden bg-[#04737d] px-6 py-16 md:py-20 text-center shadow-2xl sm:px-12 rounded-b-2xl md:rounded-b-3xl">
              <div className="mx-auto max-w-3xl text-center">
                <h1 
                  className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white"
                  dangerouslySetInnerHTML={{ __html: post[0].title.rendered }}
                />
                {!(Array.isArray(post[0].categories) && post[0].categories.includes(21)) && (
                <div className="mt-6 flex items-center justify-center gap-4 text-white/80">
                  <time dateTime={new Date(post[0].date).toISOString()}>
                    {new Date(post[0].date).toLocaleDateString('bg-BG', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </time>
                </div>
                )}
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
                  fill="url(#blog-post-gradient)"
                  fillOpacity="0.7"
                />
                <defs>
                  <radialGradient id="blog-post-gradient">
                    <stop stopColor="#04737d" />
                    <stop offset={1} stopColor="#035057" />
                  </radialGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
        <div className="bg-white py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className={hasHealthyVolunteerTag ? "flex justify-center" : "grid grid-cols-1 lg:grid-cols-12 gap-8"}>
              {/* Main Content */}
              <article className={hasHealthyVolunteerTag ? "max-w-4xl w-full" : "lg:col-span-8"}>
                {ogImage && (
                  <img
                    src={ogImage}
                    alt={meta?.og_title || post[0].title.rendered}
                    className="w-full h-auto mb-10 rounded-2xl shadow-lg"
                  />
                )}
                {post[0].id === 851 && <HerpesTrialInvite />}
                <BlogPostContent
                  content={post[0].content.rendered}
                  therapeuticAreas={therapeuticAreas}
                  tags={post[0].tags || []}
                />
              </article>

              {/* Sticky Registration Box - Right Column - Hidden for Healthy Volunteer posts */}
              {!hasHealthyVolunteerTag && (
                <aside className="lg:col-span-4">
                  <StickyRegistrationBox />
                </aside>
              )}
            </div>

            {/* Healthy Volunteer Form - shown for posts tagged zdravi-dobrovoltsi */}
            {hasHealthyVolunteerTag && (
              <div className="mt-16 pt-12 border-t border-gray-100">
                <HealthyVolunteerForm />
              </div>
            )}
          </div>
        </div>
      </>
    );
  } catch (error) {
    return (
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Статия не е намерена
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Съжаляваме, статията която търсите не съществува.
            </p>
          </div>
        </div>
      </div>
    );
  }
}
