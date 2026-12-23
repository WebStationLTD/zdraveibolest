import assert from "node:assert/strict";
import test from "node:test";
import {
  DIABETES_STUDY_SLUG,
  getClinicalStudyPath,
  isMigratedStudySlug,
  isPublicClinicalStudy,
} from "../lib/clinical-study-routing.js";
import { filterStudyCards, getStudyCardFields } from "../lib/study-card.js";

const dermatology = { id: 15, name: "Дерматология" };
const cardiology = { id: 8, name: "Кардиология" };
const volunteer = {
  id: 1565,
  slug: "klinichno-izpitvane-na-nov-lekarstven-2",
  status: "publish",
  title: { rendered: "Клинично проучване за здрави доброволци" },
  excerpt: { rendered: "<p>Кратък текст.</p>" },
  content: { rendered: "<h2>Генитален</h2><p>херпес</p>" },
  acf: { study_audience: "volunteers", study_recruiting: true, study_therapeutic_areas: ["15"] },
};
const patient = {
  ...volunteer,
  id: 1567,
  slug: "klinichno-izpitvane-na-nov-lekarstven",
  title: { rendered: "Пациентско&nbsp;проучване" },
  acf: { study_audience: "patients", study_recruiting: false, study_therapeutic_areas: [8, 15, 999] },
};
const cards = [volunteer, patient].map((study) => getStudyCardFields(study, [dermatology, cardiology]));

test("CPT cards use canonical study URLs and the ACF fields, not source post IDs or tags", () => {
  assert.equal(cards[0].href, getClinicalStudyPath(volunteer.slug));
  assert.equal(cards[0].audience, "volunteers");
  assert.equal(cards[1].audience, "patients");
  assert.equal(cards[1].title, "Пациентско проучване");
  assert.equal(cards[0].recruiting, true);
  assert.equal(cards[1].recruiting, false);
  assert.deepEqual(cards[1].areas, [dermatology, cardiology]);
});

test("filters combine audience, areas, and Bulgarian multiword text", () => {
  assert.deepEqual(filterStudyCards(cards, { query: "  ХЕРПЕС   генитален  ", audience: "volunteers", area: "15" }), [cards[0]]);
  assert.deepEqual(filterStudyCards(cards, { area: 8 }), [cards[1]]);
  assert.deepEqual(filterStudyCards(cards, { area: "8", audience: "volunteers" }), []);
  assert.deepEqual(filterStudyCards(cards, { query: "<not found>" }), []);
  assert.deepEqual(filterStudyCards(cards, { query: " \t " }), cards);
});

test("missing and unrecognized fields never invent an audience or recruitment", () => {
  const missing = getStudyCardFields({ slug: "future-study", title: { rendered: "Ново проучване" } });
  assert.equal(missing.audience, null);
  assert.equal(missing.recruiting, false);
  assert.equal(missing.image, "");
  assert.deepEqual(missing.areas, []);
  const malformed = getStudyCardFields({
    slug: "future-study",
    title: { rendered: "Заглавие" },
    excerpt: { rendered: "<p>Заглавие</p>" },
    acf: { study_audience: "unexpected", study_recruiting: "0" },
  });
  assert.equal(malformed.summary, "");
  assert.equal(malformed.audience, null);
  assert.equal(malformed.recruiting, false);
});

test("drafts, private records, and reserved routes cannot enter public discovery", () => {
  assert.equal(isPublicClinicalStudy(volunteer), true);
  for (const status of ["draft", "private", "pending", undefined]) {
    assert.equal(isPublicClinicalStudy({ ...volunteer, status }), false);
  }
  for (const slug of ["patsienti", "zdravi-dobrovoltsi", "nameri-klinichno-prouchvane"]) {
    assert.equal(isPublicClinicalStudy({ ...volunteer, slug }), false);
  }
  assert.equal(isPublicClinicalStudy(null), false);
  assert.equal(isMigratedStudySlug(patient.slug), true);
  assert.equal(isMigratedStudySlug("zaharen-diabet-tip-2"), false);
});

test("the dedicated diabetes page enters discovery only when its CPT record is published", () => {
  const study = {
    ...patient,
    slug: DIABETES_STUDY_SLUG,
    title: { rendered: "Иновативен подход при пациенти с диабет тип 2" },
    acf: { study_audience: "patients", study_recruiting: false, study_therapeutic_areas: [12] },
  };
  const endocrinology = { id: 12, name: "Ендокринология" };
  assert.equal(isPublicClinicalStudy({ ...study, status: "draft" }), false);
  assert.equal(isPublicClinicalStudy(study), true);
  const card = getStudyCardFields(study, [endocrinology]);
  assert.equal(card.href, "/klinichni-prouchvaniya/diabet-tip-2");
  assert.equal(card.recruiting, false);
  assert.deepEqual(filterStudyCards([card], { area: "12", audience: "patients", query: "диабет тип 2" }), [card]);
  assert.deepEqual(filterStudyCards([card], { audience: "volunteers" }), []);
});
