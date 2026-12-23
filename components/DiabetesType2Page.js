import Link from "next/link";
import TrialSteps from "./TrialSteps";
import styles from "./DiabetesType2Page.module.css";

function d(px) {
  return `calc(${px} / 1884 * 100cqi)`;
}

const georgia = "Georgia, 'Times New Roman', serif";

const APPLY_HREF =
  "/klinichni-prouchvaniya/patsienti?oblast=endokrinologia&zabolyavane=" +
  encodeURIComponent("Захарен диабет тип 2") +
  "#apply-form";

const summary = [
  "Захарният диабет тип 2 е хронично метаболитно заболяване, при което организмът не използва ефективно инсулина или не произвежда достатъчно количество от него. В резултат нивата на кръвната захар се повишават над нормалните стойности.",
  "Заболяването обикновено се развива постепенно и може дълго време да протича без ясно изразени симптоми. Сред основните рискови фактори са наследствената предразположеност, наднорменото тегло, ниската физическа активност и възрастта.",
  "Съвременната медицина предлага различни подходи за контрол на диабет тип 2, включително промени в начина на живот, медикаментозно лечение и нови технологични решения за проследяване на кръвната захар.",
];

const innovations = [
  {
    title: "Инсулин само веднъж седмично",
    paragraphs: [
      "Вече съществуват базални инсулини с удължено действие, предназначени за приложение веднъж седмично.",
      "Интересен факт: При пациенти, за които този подход е подходящ, една инжекция седмично може да замени ежедневното приложение на базален инсулин.",
    ],
  },
  {
    title: "Изкуствен панкреас",
    paragraphs: [
      "Системите за автоматизирано подаване на инсулин комбинират глюкозен сензор, инсулинова помпа и интелигентен алгоритъм, който регулира подаването на инсулин според измерените стойности.",
      "Интересен факт: Системата може автоматично да коригира подаването на инсулин, включително през нощта. Технологията вече се проучва и при определени пациенти с диабет тип 2.",
    ],
  },
  {
    title: "Стволови клетки, които произвеждат инсулин",
    paragraphs: [
      "Учените разработват методи за превръщане на стволови клетки в инсулин-продуциращи бета-клетки.",
      "Интересен факт: При някои участници в клинични изпитвания е постигната независимост от външно прилаган инсулин. Методът все още има ограничения и не представлява универсално лечение на диабет тип 1.",
    ],
  },
  {
    title: "Лекарства с тройно действие",
    paragraphs: [
      "Разработват се нови медикаменти, които въздействат едновременно върху три хормонални рецептора – GLP-1, GIP и глюкагон.",
      "Интересен факт: Този подход цели едновременно въздействие върху кръвната захар, апетита и телесното тегло.",
    ],
  },
  {
    title: "Проследяване на глюкозата без постоянно убождане на пръстите",
    paragraphs: [
      "Съвременните системи за непрекъснато мониториране на глюкозата използват малък сензор, поставен върху кожата, който предоставя информация за нивата и тенденциите на кръвната захар.",
      "Интересен факт: Някои устройства изпращат данните директно към мобилен телефон и могат да сигнализират при прекалено високи или ниски стойности.",
    ],
  },
  {
    title: "Възможност за ремисия на диабет тип 2",
    paragraphs: [
      "При определени пациенти със захарен диабет тип 2 е възможно постигането на ремисия чрез значително и трайно намаляване на телесното тегло и подходящи медицински интервенции.",
      "Интересен факт: Ремисията се определя като поддържане на HbA1c под 6,5% за поне три месеца без прием на обичайни глюкозопонижаващи лекарства. Това не означава окончателно излекуване.",
    ],
  },
  {
    title: "Метаболитната хирургия като възможност за контрол на диабета",
    paragraphs: [
      "При определени пациенти с диабет тип 2 и затлъстяване метаболитната хирургия може да доведе до значително подобрение на метаболитните показатели и дори до ремисия.",
      "Интересен факт: При някои пациенти подобрението в контрола на кръвната захар настъпва още в ранния период след операцията.",
    ],
  },
];

const team = [
  {
    name: "Д-р Андрей Петров",
    role: "Клинична фармакология",
    photo: "/diabet-tip-2/andrey-petrov.jpg",
    shortText:
      "Д-р Андрей Петров е утвърден медицински специалист със специалност клинична фармакология с дългогодишен опит в диагностиката и лечението на пациенти с разнообразни заболявания. В практиката си той прилага съвременни методи и индивидуален подход към всеки пациент.",
    moreText:
      "През последните години фокусът му е насочен към ефективното лечение на HSV-2 генитален херпес, като се стреми към постигане на устойчиви резултати и подобрено качество на живот.",
  },
  {
    name: "Д-р Антонина Герганова",
    role: "Ендокринолог",
    photo: "/diabet-tip-2/antonina-gerganova.jpg",
    shortText:
      "Д-р Антонина Герганова – Сиракова е ендокринолог. От 2019 г. работи в Клиниката по ендокринология и болести на обмяната към УМБАЛ „Александровска“ и е част от екипа на ДКЦ Конвекс в София.",
    moreText:
      "Завършва Медицински университет – София през 2017 г. Специалност „Ендокринология и болести на обмяната“ придобива през 2022 г. след специализация в УМБАЛ „Александровска“. От 2020 г. е редовен докторант към Катедрата по вътрешни болести на Медицински университет – София с дисертация върху ендокринните аспекти на хирургичното лечение на затлъстяването. От 2014 г. е доброволец в Отделението по клинична дензитометрия и костни метаболитни заболявания към УМБАЛ „Александровска“. Практикувала е в МЦ Хера. Владее английски и немски език.",
  },
  {
    name: "Мед. сестра Сребрина Тасева",
    role: "Медицинска сестра",
    photo: "/diabet-tip-2/srebrina-taseva.jpg",
    shortText:
      "Медицинска сестра Сребрина Тасева е опитен здравен професионалист с богат практически опит в грижата за пациенти с различни здравословни състояния. Тя работи с внимание, търпение и ангажираност към всеки случай.",
    moreText:
      "През последните години се специализира в подкрепата, лечението и проследяването на пациенти с HSV-2 генитален херпес, осигурявайки професионална медицинско сестринска грижа и подкрепа.",
  },
];

const carePoints = [
  ["Безплатни медицински прегледи", "Консултации и оценка на здравословното състояние от квалифицирани медицински специалисти."],
  ["Лабораторни и диагностични изследвания", "Изследвания, необходими за оценка и проследяване на състоянието."],
  ["Редовно медицинско наблюдение", "Проследяване на здравословното състояние и оценка на резултатите."],
  ["Индивидуална медицинска информация", "Възможност да получите повече информация за състоянието си."],
];

const importantPoints = [
  "Редовно проследяване на кръвната захар.",
  "Контрол на кръвното налягане и холестерола.",
  "Поддържане на здравословно телесно тегло.",
  "Балансирано хранене и физическа активност.",
  "Редовни профилактични прегледи.",
];

const complicationPoints = [
  "Сърдечно-съдови заболявания.",
  "Увреждане на бъбреците.",
  "Увреждане на периферните нерви.",
  "Зрителни нарушения.",
  "Проблеми с кръвообращението.",
];

function Mark({ ok }) {
  return (
    <span
      style={{
        width: d(20),
        height: d(20),
        borderRadius: d(10),
        background: ok ? "#04737D" : "#FD9300",
        color: "#fff",
        fontSize: d(13),
        lineHeight: d(20),
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none",
      }}
    >
      {ok ? "✓" : "!"}
    </span>
  );
}

function Point({ ok, children }) {
  return (
    <div
      className={styles.point}
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: d(12),
        padding: d(16),
        borderRadius: d(12),
        background: ok ? "#E5F5EF" : "#FFF0E8",
      }}
    >
      <Mark ok={ok} />
      <div style={{ fontSize: d(16), lineHeight: d(24), color: "#212529" }}>{children}</div>
    </div>
  );
}

const buttonStyle = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: `${d(12)} ${d(18)}`,
  height: d(48),
  background: "#FD9300",
  borderRadius: d(10),
  color: "#fff",
  fontWeight: 700,
  fontSize: d(16),
  lineHeight: d(24),
};

function HeroLeaf({ className, id = "hero-leaf", style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 252 317" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMin meet">
      <g clipPath={`url(#${id})`}>
        <path d="M248.257 2.94484C247.965 2.83872 247.647 2.83872 247.408 3.13055C185.078 79.6975 140.242 174.146 116.722 272.548C110.325 221.211 119.191 168.867 141.198 121.961C164.824 71.7384 201.483 33.9324 246.426 2.30811C247.726 1.40607 246.611 -0.557185 245.178 0.159138C146.003 51.2038 95.7512 178.046 113.431 284.539C113.484 284.884 113.617 285.15 113.802 285.388C106.927 316.721 102.202 348.425 99.7862 379.996C97.6891 355.217 94.2912 330.437 89.3271 305.976C89.3271 305.976 89.3271 305.976 89.3271 305.95C112.741 230.629 78.0716 148.809 5.57486 116.283C4.0352 115.593 2.65482 117.822 4.22102 118.591C33.7666 133.316 58.9055 156.052 74.7269 185.183C83.8056 201.924 89.4067 220.203 91.5835 239.093C92.6453 248.299 93.017 257.558 92.3799 266.844C91.8755 274.352 92.0613 290.297 87.4158 296.664C87.4158 296.69 87.3627 296.717 87.3627 296.743C73.0279 231.664 47.0926 169.636 3.76974 118.485C3.55738 118.22 3.26537 118.246 2.97337 118.352C1.51334 118.14 -0.318322 119.334 0.0267747 121.297C6.26506 158.758 9.26474 199.032 24.7675 234.052C37.3237 262.413 57.3128 286.29 82.2128 304.543C90.7075 347.204 94.7956 391.059 96.5741 434.702C96.6272 435.869 97.2378 436.639 98.0076 437.063C98.4854 439.769 102.759 439.637 102.866 436.639C104.591 384.347 110.405 332.851 121.607 282.258C158.399 251.138 188.343 212.509 208.545 168.654C232.064 117.557 240.267 60.3568 251.921 5.73054C252.425 3.39586 249.823 2.06933 248.231 2.91831L248.257 2.94484ZM70.5061 289.421C64.7456 284.221 59.3568 278.65 54.3662 272.733C42.4471 258.593 32.7844 242.356 26.1479 225.085C13.751 192.903 10.592 156.848 5.09704 122.889C44.8097 175.605 67.878 235.697 81.0448 298.601C77.5673 297.035 73.9305 292.499 70.5326 289.421H70.5061ZM204.191 166.107C185.158 207.442 157.523 243.974 123.545 274.007C128.642 252.172 134.747 230.523 142.047 209.06C166.629 136.526 202.997 70.2262 246.558 7.53461C235.117 60.6752 227.1 116.442 204.218 166.107H204.191Z" fill="#FD9300" />
      </g>
      <defs>
        <clipPath id={id}>
          <rect width="252" height="317" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

function HeroRings({ className, id = "hero-rings", style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 682 255" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMin meet">
      <g clipPath={`url(#${id})`}>
        <path d="M278.054 180.582C227.156 185.285 207.239 239.018 206.366 283.064C206.304 286.21 210.917 286.116 211.198 283.064C214.626 243.13 231.208 191.235 279.02 187.746C330.572 183.977 343.258 240.95 353.45 279.17C354.541 283.22 360.213 281.444 359.59 277.488C353.014 235.467 330.915 175.722 278.054 180.582Z" fill="#FD9300" />
        <path d="M401.512 263.626C396.556 242.226 389.356 221.169 378.042 202.262C360.588 173.043 331.819 148.404 297.347 143.077C214.564 130.275 166.128 218.771 155.126 287.456C154.845 289.262 157.432 290.103 157.962 288.234C175.448 226.371 209.515 144.946 287.81 149.152C321.503 150.958 350.583 173.106 368.629 200.486C389.138 231.573 392.005 266.648 403.787 300.507C402.353 296.427 396.026 298.046 397.21 302.314C397.397 302.937 397.553 303.529 397.74 304.152C398.177 305.647 399.548 306.644 401.075 306.706C401.854 306.706 402.603 306.737 403.382 306.768C404.535 306.768 405.938 306.083 406.436 305.024C411.704 293.748 404.161 275.152 401.512 263.689V263.626Z" fill="#FD9300" />
        <path d="M402.258 147.595C373.49 114.95 328.576 99.7805 285.782 101.618C186.511 105.917 123.333 200.3 118.564 292.659C118.439 295.337 122.491 295.275 122.709 292.659C130.283 203.259 190.937 111.119 288.369 108.502C328.545 107.443 370.342 121.866 397.271 152.548C431.214 191.204 437.79 249.859 445.925 298.577C446.517 302.19 452.72 301.38 452.377 297.705C447.484 248.115 436.294 186.221 402.227 147.595H402.258Z" fill="#FD9300" />
        <path d="M429.249 124.14C392.096 80.0007 337.177 63.7407 280.763 70.064C167.746 82.7419 81.8463 179.43 82.5943 292.908C82.5943 295.493 86.5215 295.493 86.615 292.908C89.763 181.424 174.323 85.9192 286.996 76.512C345.156 71.6527 398.298 92.0245 432.646 139.995C465.217 185.473 475.191 241.791 483.108 295.961C483.762 300.446 490.557 298.546 489.902 294.092C481.144 234.284 469.3 171.736 429.249 124.14Z" fill="#FD9300" />
        <path d="M409.334 30.0672C303.455 -8.05988 171.769 45.4862 103.261 129.123C65.6408 175.037 42.7009 231.2 38.4931 290.384C38.3373 292.72 41.797 292.627 42.0775 290.384C57.7552 152.018 167.998 43.0565 306.51 27.6998C377.761 19.7878 444.398 40.3777 488.813 98.4404C532.262 155.195 542.111 228.178 537.187 297.673C536.875 302.19 543.888 302.158 544.231 297.673C551.618 193.384 518.299 69.2844 409.365 30.0672H409.334Z" fill="#FD9300" />
      </g>
      <defs>
        <clipPath id={id}>
          <rect width="682" height="255" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

function HeroBlob({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 598 423" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMin slice">
      <path d="M16.0826 472.23C16.0826 472.23 -27.543 356.731 28.9081 261.799C85.3592 166.835 193.144 243.823 275.277 177.102C357.411 110.349 436.954 0 567.831 0C698.708 0 680.733 143.71 680.733 143.71L691 503L16.0826 482.466V472.198V472.23Z" fill="#035057" />
    </svg>
  );
}

export default function DiabetesType2Page({ sections = {} }) {
  const { hero, overview, consultation } = sections;
  const emails = hero?.emails ?? [
    { href: "mailto:info@zdraveibolest.bg", label: "info@zdraveibolest.bg" },
    { href: "mailto:office@zdraveibolest.bg", label: "office@zdraveibolest.bg" },
  ];
  return (
    <div className={styles.page} style={{ background: "#FEFEFE", color: "#212529" }}>
      <div
        className="mx-auto w-full max-w-[1884px]"
        style={{ containerType: "inline-size", display: "flex", flexDirection: "column", alignItems: "stretch" }}
      >
        <section
          data-study-section="hero"
          data-content-source={hero ? "wordpress" : "local"}
          style={{
            position: "relative",
            width: "100%",
            height: d(583.19),
            minHeight: d(560),
            background: "#04737D",
            borderRadius: d(20),
            overflow: "clip",
          }}
        >
          <HeroBlob className="absolute h-full w-full" style={{ left: d(1286), top: d(221), width: d(599), height: d(423) }} />
          <HeroRings className="absolute h-full w-full" style={{ left: d(974), top: d(389), width: d(682), height: d(255) }} />
          <HeroLeaf className="absolute h-full w-full" style={{ left: d(1588), top: d(327), width: d(252), height: d(317) }} />

          <div
            style={{
              position: "absolute",
              left: d(303),
              top: d(80),
              width: d(793.95),
              height: d(424),
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <h1
              style={{
                width: d(780),
                margin: 0,
                fontFamily: georgia,
                fontWeight: 400,
                fontSize: d(59.934),
                lineHeight: d(69),
                letterSpacing: d(-1.49835),
                color: "#fff",
              }}
            >
              {hero?.heading ?? "Иновативен подход при пациенти с диабет тип 2"}
            </h1>
            <Link href={hero?.apply.href ?? APPLY_HREF} style={{ ...buttonStyle, marginTop: d(36), width: "fit-content" }}>
              {hero?.apply.label ?? "Кандидатствай"}
            </Link>
          </div>

          <aside
            style={{
              position: "absolute",
              left: d(1196.83),
              top: d(139.11),
              width: d(384.16),
              boxSizing: "border-box",
              padding: d(32),
              background: "rgba(3, 80, 87, 0.76)",
              border: "1px solid rgba(255, 255, 255, 0.32)",
              backdropFilter: "blur(12px)",
              borderRadius: d(20),
              color: "#fff",
            }}
          >
            <p style={{ margin: 0, fontFamily: georgia, fontWeight: 400, fontSize: d(26), lineHeight: d(32), whiteSpace: "pre-line" }}>
              {hero?.contactHeading ?? "Имате въпроси?\nСвържете се с нас."}
            </p>
            <p style={{ margin: `${d(22)} 0 0`, fontSize: d(13), lineHeight: d(18), letterSpacing: d(1.2), textTransform: "uppercase" }}>
              Телефон
            </p>
            <a href={hero?.phone.href ?? "tel:+359889267195"} style={{ color: "#fff", fontWeight: 600, fontSize: d(20), lineHeight: d(28) }}>
              {hero?.phone.label ?? "0889 267 195"}
            </a>
            <p style={{ margin: `${d(16)} 0 0`, fontSize: d(13), lineHeight: d(18), letterSpacing: d(1.2), textTransform: "uppercase" }}>
              Имейл
            </p>
            <p style={{ margin: `${d(6)} 0 0`, display: "flex", flexDirection: "column", gap: d(4), fontSize: d(15), lineHeight: d(22) }}>
              {emails.map(({ href, label }) => <a key={href} href={href} style={{ color: "#fff" }}>{label}</a>)}
            </p>
          </aside>
        </section>

        <section data-study-section="overview" data-content-source={overview ? "wordpress" : "local"} style={{ display: "flex", justifyContent: "center", paddingTop: d(80), paddingBottom: d(16.84), background: "#FEFEFE" }}>
          <div
            style={{
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: d(30),
              width: d(1278),
              padding: d(57),
              background: "#fff",
              border: "1px solid #47C8CE",
              borderRadius: d(20),
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: d(17), width: d(700) }}>
              <p style={{ margin: 0, fontSize: d(14), lineHeight: "140%", letterSpacing: "0.2em", textTransform: "uppercase", color: "#00A4B2" }}>
                {overview?.kicker ?? "Диабет тип 2"}
              </p>
              <h2 style={{ margin: 0, fontFamily: georgia, fontWeight: 400, fontSize: d(30), lineHeight: "150%", textAlign: "center", color: "#212529" }}>
                {overview?.heading ?? "Какво представлява диабет тип 2?"}
              </h2>
              <span style={{ width: d(36), borderTop: `${d(4)} solid #00A4B2` }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: d(20), width: d(1161.84) }}>
              {(overview?.paragraphs ?? summary).map((paragraph, index) => (
                <p key={index} style={{ margin: 0, fontSize: d(16), lineHeight: d(26), color: "#212529" }}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section data-study-section="team" data-content-source={sections.team ? "wordpress" : "local"} style={{ display: "flex", justifyContent: "center", paddingTop: d(80), background: "#FEFEFE" }}>
          <div style={{ width: d(1278) }}>
            <h2 style={{ margin: 0, fontFamily: georgia, fontWeight: 400, fontSize: d(30), lineHeight: d(45), color: "#212529" }}>
              {sections.team?.heading ?? "Нашият екип"}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: d(24), marginTop: d(28) }}>
              {(sections.team?.items ?? team).map((person) => (
                <article
                  key={person.name}
                  style={{
                    display: "flex",
                    gap: d(28),
                    alignItems: "flex-start",
                    padding: d(24),
                    background: "#fff",
                    border: "1px solid #47C8CE",
                    borderRadius: d(20),
                  }}
                >
                  <img
                    src={person.photo}
                    alt={person.name}
                    width={400}
                    height={533}
                    style={{ width: d(180), height: d(240), objectFit: "cover", borderRadius: d(16), flex: "none" }}
                  />
                  <div>
                    <h3 style={{ margin: 0, fontFamily: georgia, fontWeight: 400, fontSize: d(26), lineHeight: d(34), color: "#035057" }}>
                      {person.name}
                    </h3>
                    <p style={{ margin: `${d(6)} 0 0`, fontWeight: 600, fontSize: d(14), lineHeight: d(20), color: "#FD9300" }}>
                      {person.role}
                    </p>
                    <p style={{ margin: `${d(14)} 0 0`, fontSize: d(16), lineHeight: d(26), color: "#212529" }}>{person.shortText}</p>
                    {person.moreText && <details className="group" style={{ display: "flex", flexDirection: "column", marginTop: d(14) }}>
                      <summary
                        className="[&::-webkit-details-marker]:hidden"
                        style={{
                          order: 2,
                          alignSelf: "flex-start",
                          ...buttonStyle,
                          background: "transparent",
                          color: "#04737D",
                          border: "1px solid #04737D",
                          fontWeight: 600,
                          cursor: "pointer",
                          listStyle: "none",
                        }}
                      >
                        <span className="group-open:hidden">Повече информация</span>
                        <span className="hidden group-open:inline">По-малко</span>
                      </summary>
                      <p style={{ order: 1, margin: `0 0 ${d(16)}`, fontSize: d(16), lineHeight: d(26), color: "#212529" }}>{person.moreText}</p>
                    </details>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section data-study-section="innovations" data-content-source={sections.innovations ? "wordpress" : "local"} style={{ display: "flex", justifyContent: "center", paddingTop: d(80), paddingBottom: d(84), background: "#FEFEFE" }}>
          <div style={{ width: d(1278) }}>
            <div style={{ display: "flex", gap: d(16), width: d(1162) }}>
              <span
                style={{
                  width: d(42),
                  height: d(42),
                  background: "#F6F6F6",
                  borderRadius: d(12),
                  color: "#04737D",
                  fontSize: d(25),
                  lineHeight: d(42),
                  textAlign: "center",
                  flex: "none",
                }}
              >
                ◷
              </span>
              <h2 style={{ margin: 0, fontFamily: georgia, fontWeight: 400, fontSize: d(30), lineHeight: d(45), color: "#212529" }}>
                {sections.innovations?.heading ?? "7 интересни иновации в областта на диабета"}
              </h2>
            </div>
            <div style={{ marginTop: d(24) }}>
              <TrialSteps steps={sections.innovations?.items ?? innovations} label="Иновации при диабет" itemLabel="Иновация" />
            </div>
          </div>
        </section>

        <section
          className={styles.checklists}
          style={{
            position: "relative",
            overflow: "clip",
            display: "flex",
            justifyContent: "center",
            padding: `${d(60)} 0`,
            background: "#04737D",
            borderRadius: d(20),
          }}
        >
          <HeroRings className="absolute h-full w-full" id="care-rings" style={{ left: d(-121), top: d(494), width: d(682), height: d(255) }} />
          <div style={{ position: "relative", zIndex: 1, display: "flex", gap: d(30), width: d(1278), padding: `${d(30)} 0` }}>
            <article data-study-section="important" data-content-source={sections.important ? "wordpress" : "local"} style={{ flex: "1 1 0", background: "#fff", border: "1px solid #C8DCDA", boxShadow: "0px 12px 28px rgba(3, 80, 87, 0.08)", borderRadius: d(20), overflow: "hidden" }}>
              <header style={{ display: "flex", alignItems: "center", gap: d(14), padding: `${d(22)} ${d(24)}`, borderBottom: "1px solid #D6E5E3" }}>
                <span style={{ width: d(38), height: d(38), borderRadius: "50%", background: "#04737D", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: d(20), flex: "none" }}>✓</span>
                <h2 style={{ margin: 0, fontFamily: georgia, fontWeight: 400, fontSize: d(23), lineHeight: d(34), color: "#212529" }}>
                  {sections.important?.heading ?? "Какво е важно при диабет тип 2?"}
                </h2>
              </header>
              <div style={{ display: "flex", flexDirection: "column", gap: d(12), padding: d(24) }}>
                {(sections.important?.items ?? importantPoints).map((item) => (
                  <Point key={item} ok>{item}</Point>
                ))}
              </div>
            </article>
            <article data-study-section="complications" data-content-source={sections.complications ? "wordpress" : "local"} style={{ flex: "1 1 0", background: "#fff", border: "1px solid #C8DCDA", boxShadow: "0px 12px 28px rgba(3, 80, 87, 0.08)", borderRadius: d(20), overflow: "hidden" }}>
              <header style={{ display: "flex", alignItems: "center", gap: d(14), padding: `${d(22)} ${d(24)}`, borderBottom: "1px solid #D6E5E3" }}>
                <span style={{ width: d(38), height: d(38), borderRadius: "50%", background: "#FD9300", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: d(20), flex: "none" }}>!</span>
                <h2 style={{ margin: 0, fontFamily: georgia, fontWeight: 400, fontSize: d(23), lineHeight: d(34), color: "#212529" }}>
                  {sections.complications?.heading ?? "Какви усложнения могат да възникнат?"}
                </h2>
              </header>
              <div style={{ display: "flex", flexDirection: "column", gap: d(12), padding: d(24) }}>
                {(sections.complications?.items ?? complicationPoints).map((item) => (
                  <Point key={item} ok={false}>{item}</Point>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section data-study-section="care" data-content-source={sections.care?.length ? "wordpress" : "local"} style={{ display: "flex", justifyContent: "center", paddingTop: d(80) }}>
          <article style={{ width: d(1278), background: "#fff", border: "1px solid #C8DCDA", boxShadow: "0px 12px 28px rgba(3, 80, 87, 0.08)", borderRadius: d(20), overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: d(12), padding: d(24) }}>
              {(sections.care?.length ? sections.care : carePoints).map(([title, text]) => (
                <Point key={title} ok>
                  <span style={{ fontWeight: 700 }}>{title}</span>
                  <span style={{ display: "block", marginTop: d(4) }}>{text}</span>
                </Point>
              ))}
            </div>
          </article>
        </section>

        <section data-study-section="consultation" data-content-source={consultation ? "wordpress" : "local"} style={{ display: "flex", justifyContent: "center", padding: `${d(28)} 0 ${d(80)}` }}>
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              width: d(1278),
              padding: `${d(65)} ${d(100)}`,
              background: "linear-gradient(139deg, #00AAB5 42.49%, #004A4F 169.28%)",
              borderRadius: d(24),
              color: "#fff",
            }}
          >
            <span style={{ position: "absolute", width: d(170), height: d(170), right: d(-40), top: d(-42), border: `${d(14)} solid rgba(255,255,255,0.09)`, borderRadius: "50%" }} />
            <div style={{ position: "relative", display: "flex", alignItems: "center", gap: d(48) }}>
              <h2 style={{ margin: 0, width: d(618), flex: "none", fontFamily: georgia, fontWeight: 500, fontSize: d(42.81), lineHeight: d(48), color: "#fff", whiteSpace: "pre-line" }}>
                {consultation?.heading ?? "Безплатна\nконсултация"}
              </h2>
              <div
                style={{
                  boxSizing: "border-box",
                  width: d(412),
                  padding: d(28),
                  background: "rgba(3, 80, 87, 0.25)",
                  border: "1px solid rgba(255,255,255,0.38)",
                  borderRadius: d(20),
                  flex: "none",
                }}
              >
                <p style={{ margin: `0 0 ${d(22)}`, fontSize: d(16), lineHeight: d(24), color: "#fff", textAlign: "left", hyphens: "manual", WebkitHyphens: "manual" }}>
                  {consultation?.text ?? "Получете повече информация за съвременните подходи при диабет тип 2 и възможностите за специализирана медицинска грижа от компетентно лице."}
                </p>
                <Link
                  href={consultation?.link.href ?? "/contact"}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%",
                    height: d(54.5),
                    background: "#FD9300",
                    borderRadius: d(10),
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: d(15),
                    lineHeight: d(22),
                    textDecoration: "none",
                  }}
                >
                  {consultation?.link.label ?? "Свържете се с нас"}
                </Link>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
