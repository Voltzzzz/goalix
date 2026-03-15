export function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function buildTeamSlug(name: string, id: string | number) {
  return `${slugify(name)}-${id}`;
}

export function buildCompetitionSlug(name: string, code: string) {
  return `${slugify(name)}-${code.toLowerCase()}`;
}

export function extractSlugIdentifier(slug: string) {
  return slug.split("-").at(-1) ?? slug;
}
