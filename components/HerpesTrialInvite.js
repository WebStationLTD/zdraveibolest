import Link from "next/link";

export default function HerpesTrialInvite() {
  return (
    <section className="mb-10 rounded-2xl border border-[#04737d]/15 bg-[#04737d]/5 p-6 md:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#04737d]">
        Клинично изпитване
      </p>
      <h2 className="mt-2 text-2xl font-bold text-gray-900 md:text-3xl">
        Генитален херпес
      </h2>
      <p className="mt-3 text-lg text-gray-800">
        Иновативна терапия при пациенти с генитален херпес
      </p>

      <h3 className="mt-6 text-lg font-semibold text-gray-900">
        Кой може да участва?
      </h3>
      <p className="mt-2 text-gray-700">
        Мъже и жени с генитален херпес на възраст от 18 до 65 години.
      </p>
      <p className="mt-3 font-medium text-gray-900">
        Участието е безплатно, доброволно и конфиденциално!
      </p>

      <h3 className="mt-6 text-lg font-semibold text-gray-900">Вие ще получите:</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-gray-700">
        <li>Парична компенсация</li>
        <li>Безплатни прегледи</li>
        <li>Безплатни изследвания</li>
      </ul>

      <h3 className="mt-6 text-lg font-semibold text-gray-900">Одобрено от</h3>
      <p className="mt-2 text-gray-700">
        Изпълнителна агенция по лекарствата
        <br />
        Етичната комисия за клинични изпитвания
      </p>

      <p className="mt-6 text-gray-700">
        Адрес: ДКЦ Конвекс
        <br />
        гр. София
        <br />
        ул. Синанишко езеро 11А
      </p>
      <p className="mt-3 text-gray-700">
        Тел.:{" "}
        <a href="tel:+359889267195" className="font-medium text-[#04737d]">
          +359 889 267 195
        </a>
      </p>

      <Link
        href="/klinichni-prouchvaniya/patsienti#apply-form"
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#fd9300] px-6 py-3 text-base font-semibold text-[#202020] transition-colors hover:bg-[#ffab33] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04737d]"
      >
        Запишете се за участие
      </Link>
    </section>
  );
}
