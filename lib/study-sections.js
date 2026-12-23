function byType(blocks, type) {
  return Array.isArray(blocks) ? blocks.filter((block) => block?.type === type) : [];
}

function first(blocks, type) {
  return byType(blocks, type)[0];
}

function text(block) {
  return typeof block?.text === "string" ? block.text.trim() : "";
}

function children(block) {
  return Array.isArray(block?.children) ? block.children : [];
}

function title(blocks) {
  return text(first(blocks, "heading"));
}

function paragraphs(blocks) {
  return byType(blocks, "paragraph").map(text).filter(Boolean);
}

function group(blocks, slot) {
  return children(byType(blocks, "group").find((block) => block.slot === slot));
}

function links(blocks) {
  return byType(blocks, "buttons")
    .flatMap((block) => byType(children(block), "button"))
    .filter((block) => text(block) && typeof block.url === "string")
    .map((block) => ({ label: text(block), href: block.url }));
}

function siteLink(blocks) {
  return links(blocks).find(({ href }) =>
    /^\/(?![\\/])/.test(href) || /^https:\/\/zdraveibolest\.bg(?:\/|$)/i.test(href)
  );
}

function headingWithItems(blocks, items) {
  const heading = title(blocks);
  return heading && items.length ? { heading, items } : null;
}

function checklist(blocks) {
  return headingWithItems(
    blocks,
    byType(children(first(blocks, "list")), "list-item").map(text).filter(Boolean)
  );
}

export function readDiabetesStudySections(sections = {}) {
  if (!sections || typeof sections !== "object") return {};

  const hero = sections["study-hero"];
  const contacts = group(hero, "study-contacts");
  const contactHeading = paragraphs(contacts)[0];
  const phone = links(contacts).find(({ href }) => /^tel:\+?[0-9(). -]+$/.test(href));
  const emails = links(contacts).filter(({ href }) => /^mailto:[^?\s]+@[^?\s]+$/i.test(href));
  const apply = siteLink(hero);
  const overview = sections["study-overview"];
  const overviewText = paragraphs(overview);
  const team = sections["study-team"];
  const innovations = sections["study-innovations"];
  const consultation = sections["study-consultation"];
  const contactLink = siteLink(consultation);

  return {
    hero: title(hero) && apply && contactHeading && phone && emails.length
      ? { heading: title(hero), apply, contactHeading, phone, emails }
      : null,
    overview: title(overview) && overviewText.length
      ? { heading: title(overview), kicker: paragraphs(group(overview, "study-overview-kicker"))[0], paragraphs: overviewText }
      : null,
    team: headingWithItems(team, byType(team, "group").map((person) => {
      const blocks = children(person);
      const [role, shortText, moreText] = paragraphs(blocks);
      const photo = first(blocks, "image")?.url;
      return { name: title(blocks), role, shortText, moreText, photo };
    }).filter(({ name, role, shortText, photo }) => name && role && shortText && /^https:\/\//i.test(photo))),
    innovations: headingWithItems(innovations, byType(innovations, "group").map((item) => {
      const blocks = children(item);
      return { title: title(blocks), paragraphs: paragraphs(blocks) };
    }).filter((item) => item.title && item.paragraphs.length)),
    important: checklist(sections["study-important"]),
    complications: checklist(sections["study-complications"]),
    care: byType(sections["study-care"], "group").map((item) => {
      const blocks = children(item);
      return [title(blocks), paragraphs(blocks).join("\n\n")];
    }).filter(([name, description]) => name && description),
    consultation: title(consultation) && paragraphs(consultation).length && contactLink
      ? { heading: title(consultation), text: paragraphs(consultation).join("\n\n"), link: contactLink }
      : null,
  };
}
