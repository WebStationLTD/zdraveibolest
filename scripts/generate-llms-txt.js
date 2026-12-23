import { writeFileSync } from "fs";
import {
  getClinicalStudyPath,
  isMigratedStudySlug,
  isPublicClinicalStudy,
  LEGACY_STUDY_CATEGORY_ID,
} from "../lib/clinical-study-routing.js";

const SITE = "https://zdraveibolest.bg";
const WP =
  process.env.NEXT_PUBLIC_WORDPRESS_API_URL ||
  "https://zdraveibolest.admin-panels.com/wp-json/wp/v2";

function decodeSlug(slug) {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

function blogUrl(slug) {
  return `${SITE}/blog/${decodeSlug(slug)}`;
}

function stripHtml(html) {
  return (html || "")
    .replace(/<[^>]+>/g, "")
    .replace(/&#8211;/g, "–")
    .replace(/&nbsp;/g, " ")
    .trim();
}

const cats = await fetch(
  `${WP}/categories?per_page=100&hide_empty=false`
).then((r) => r.json());
const posts = await fetch(
  `${WP}/posts?status=publish&categories_exclude=${LEGACY_STUDY_CATEGORY_ID}&per_page=100&_fields=slug,title,categories`
).then((r) => r.json()).then((items) => items.filter(({ slug }) => !isMigratedStudySlug(slug)));
const studies = await fetch(
  `${WP}/clinical-studies?status=publish&per_page=100&_fields=slug,title,status`
).then((r) => {
  if (!r.ok) throw new Error(`Clinical studies request failed (${r.status})`);
  return r.json();
}).then((items) => items.filter(isPublicClinicalStudy));

const therapeuticIds = [
  [6, "Пулмология"],
  [7, "Ревматология"],
  [8, "Кардиология"],
  [9, "Неврология"],
  [10, "Нефрология"],
  [11, "Гастроентерология"],
  [12, "Ендокринология"],
  [13, "Онкология"],
  [14, "Алергология"],
  [15, "Дерматология"],
  [17, "Хематология"],
  [18, "Акушер-гинекология"],
];

const catMap = Object.fromEntries(cats.map((c) => [c.id, c]));
const lines = [];

lines.push("# Здраве и Болест (zdraveibolest.bg)");
lines.push("");
lines.push(
  "> Българска здравна платформа на Диагностично-консултативен център „Конвекс“ ООД. Предоставя медицинска информация за заболявания на разбираем език, статии по терапевтични области, информация за клинични проучвания и възможност за регистрация за достъп до пълно съдържание."
);
lines.push("");
lines.push(
  "Език: **български (bg_BG)**. Аудитория: пациенти, близки и здравно грамотни граждани в България. Сайтът **не замества** медицинска консултация с лекар."
);
lines.push("");
lines.push(
  "**Оператор:** „Диагностично-консултативен център Конвекс“ ООД · София 1680, ул. „Синанишко езеро“ № 11А · тел. +359885900109 · info@zdraveibolest.bg · office@zdraveibolest.bg"
);
lines.push("");
lines.push(
  "**Архитектура:** Headless WordPress (CMS) + Next.js frontend. Пълен URL индекс: [sitemap.xml](" +
    SITE +
    "/sitemap.xml). Структурирани данни: Organization + WebSite + MedicalWebPage (JSON-LD)."
);
lines.push("");
const paywallOn = process.env.NEXT_PUBLIC_ENABLE_PAYWALL === "true";
lines.push(
  paywallOn
    ? "**Достъп до съдържание:** Повечето статии изискват безплатна регистрация (paywall). Статии с таг „Здрави доброволци“ (ID 27) са публично достъпни без login. Auth страниците (/login, /register) са noindex."
    : "**Достъп до съдържание:** Статиите са публично достъпни без регистрация. Регистрацията е за клинични проучвания, профил и участие като доброволец. Auth страниците (/login, /register) са noindex."
);
lines.push("");
lines.push(
  "**URL конвенции:** Каноничният hub за здравни статии е `/kategoriya/statii`. `/blog` е alias. Старите кирилски адреси, `/blog/category/*` и `/services/*` → 301 към латинските `/kategoriya/*` или `/blog/*`. `/team` е noindex."
);
lines.push("");

lines.push("## Основни страници");
lines.push(
  `- [Начало](${SITE}/): Главна страница – терапевтични области, последни статии, мисия, CTA за регистрация.`
);
lines.push(
  `- [За нас – Нашата мисия](${SITE}/nashata-misiya): Мисия, визия и ценности на платформата.`
);
lines.push(
  `- [Контакти](${SITE}/contact): Форма, телефон, имейл и карта.`
);
lines.push("");

lines.push("## Здравна информация");
lines.push(
  `- [Статии (hub)](${SITE}/kategoriya/${decodeSlug(catMap[19]?.slug || "statii")}): Каталог от ${catMap[19]?.count || 33}+ здравни статии на разбираем език.`
);
lines.push(
  `- [Подкасти](${SITE}/kategoriya/${decodeSlug(catMap[20]?.slug || "podkasti")}): Аудио съдържание (hub).`
);
lines.push(
  `- [Blog alias](${SITE}/blog): Пренасочва канонично към /kategoriya/${decodeSlug(catMap[19]?.slug || "statii")}.`
);
lines.push("");

lines.push("## Терапевтични области");
for (const [id, name] of therapeuticIds) {
  const c = catMap[id];
  const slug = decodeSlug(c?.slug || "");
  const count = c?.count || 0;
  const pubLabel =
    count === 1 ? "публикация" : count > 1 ? "публикации" : "публикации";
  lines.push(
    `- [${name}](${SITE}/kategoriya/${slug}): Статии и информация за ${name.toLowerCase()} (${count} ${pubLabel}).`
  );
}
lines.push("");

lines.push("## Клинични проучвания");
lines.push(
  `- [Какво представляват клиничните проучвания](${SITE}/klinichni-prouchvaniya): Обяснение на фази, ползи, екип, форма за регистрация.`
);
lines.push(
  `- [Намери клинично проучване](${SITE}/klinichni-prouchvaniya/nameri-klinichno-prouchvane): Търсене по терапевтична област и филтри.`
);
lines.push(
  `- [Здрави доброволци](${SITE}/klinichni-prouchvaniya/zdravi-dobrovoltsi): Участие на здрави доброволци в изпитвания.`
);
lines.push(
  `- [Пациенти](${SITE}/klinichni-prouchvaniya/patsienti): Клинични проучвания за пациенти – кандидатура и стъпки за участие.`
);
lines.push(
  `- [Пътят на пациента](${SITE}/patiat-na-patsienta): Стъпки от първи контакт до финално посещение.`
);
lines.push(
  `- [Често задавани въпроси](${SITE}/chesto-zadavani-vaprosi): FAQ за безопасност, права и възнаграждение.`
);
for (const study of studies) {
  lines.push(`- [${stripHtml(study.title?.rendered)}](${SITE}${getClinicalStudyPath(study.slug)})`);
}
lines.push("");

const byCat = {};
for (const p of posts) {
  const title = stripHtml(p.title?.rendered);
  const primaryCat =
    p.categories?.find((id) => id !== 1 && catMap[id]) || p.categories?.[0];
  const catName = stripHtml(catMap[primaryCat]?.name) || "Други";
  if (!byCat[catName]) byCat[catName] = [];
  byCat[catName].push({ title, url: blogUrl(p.slug) });
}

lines.push(`## Публикации (${posts.length} статии)`);
lines.push(
  "Всички публикации са на `/blog/{slug}` с JSON-LD тип MedicalWebPage."
);
lines.push("");

for (const [catName, items] of Object.entries(byCat).sort((a, b) =>
  a[0].localeCompare(b[0], "bg")
)) {
  lines.push(`### ${catName}`);
  for (const item of items.sort((a, b) =>
    a.title.localeCompare(b.title, "bg")
  )) {
    lines.push(`- [${item.title}](${item.url})`);
  }
  lines.push("");
}

lines.push("## Optional");
lines.push(
  `- [Политика за поверителност](${SITE}/privacy-policy): GDPR и обработка на лични данни.`
);
lines.push(
  `- [Политика за бисквитки](${SITE}/cookie-policy): бисквитки и външни технологии.`
);
lines.push(
  `- [Условия за ползване](${SITE}/usloviya-za-polzvane): правила за ползване на сайта и регистрацията.`
);
lines.push(
  `- [Sitemap](${SITE}/sitemap.xml): Пълен машинен индекс на indexable URL-и.`
);
lines.push(
  `- [Robots](${SITE}/robots.txt): Правила за crawl; auth маршрути са disallow.`
);
lines.push("");

const content = lines.join("\n");
writeFileSync("public/llms.txt", `\uFEFF${content}`, "utf8");
console.log(`Generated public/llms.txt (${Buffer.byteLength(content, "utf8")} bytes, ${lines.length} lines)`);
