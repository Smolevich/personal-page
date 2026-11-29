import Ajv, { type ErrorObject, type ValidateFunction } from "ajv";
import catalog from "../../blocks.json";
import schema from "../../schema/data.schema.json";
import { resolveLook, STYLE_NAMES } from "./look";
import type { BlockRef, PageData } from "./types";

export interface CatalogEntry {
  type: string;
  kind: "section" | "figure";
  purpose: string;
  props: object;
  example: BlockRef;
}

export const CATALOG = catalog.blocks as CatalogEntry[];

export interface Report {
  errors: string[];
  warnings: string[];
}

const ajv = new Ajv({ allErrors: true, strict: false });
const validateData = ajv.compile(schema);
const validateProps = new Map<string, ValidateFunction>(CATALOG.map((entry) => [entry.type, ajv.compile(entry.props)]));
const kindOf = new Map(CATALOG.map((entry) => [entry.type, entry.kind]));

const describe = (at: string, errors: ErrorObject[] | null | undefined) =>
  (errors ?? []).map((error) => `${at}${error.instancePath || ""} ${error.message}${error.params && "allowedValues" in error.params ? `: ${(error.params.allowedValues as string[]).join(", ")}` : ""}`);

function checkBlock(block: BlockRef, at: string, allowed: "section" | "figure" | "any"): string[] {
  const kind = kindOf.get(block.type);
  if (!kind) return [`${at}.type "${block.type}" is not in blocks.json`];
  if (allowed !== "any" && kind !== allowed) return [`${at}.type "${block.type}" is a ${kind} block; a ${allowed} block goes here`];
  const check = validateProps.get(block.type)!;
  return check(block.props ?? {}) ? [] : describe(`${at}.props`, check.errors);
}

const hasNumber = (text: string) => /\d/.test(text);

// themeNames are the folders in themes/; this module runs inside the Vite config, where
// import.meta.glob does not exist, so the caller reads them from disk.
export function validate(input: unknown, themeNames: string[] = []): Report {
  if (!validateData(input)) return { errors: describe("data", validateData.errors), warnings: [] };
  const data = input as unknown as PageData;
  const errors: string[] = [];
  const warnings: string[] = [];

  const known = [...STYLE_NAMES, ...themeNames];
  const { style, switcher = [] } = data.x.theme ?? {};
  if (style && !known.includes(style)) errors.push(`x.theme.style "${style}" is neither a built-in style nor a folder in themes/: ${known.join(", ")}`);
  for (const name of switcher) if (!known.includes(name)) errors.push(`x.theme.switcher: unknown style "${name}"`);

  data.x.page.blocks.forEach((block, i) => errors.push(...checkBlock(block, `x.page.blocks[${i}]`, "any")));
  if (data.x.hero?.figure) errors.push(...checkBlock(data.x.hero.figure, "x.hero.figure", "figure"));
  data.x.cases?.forEach((item, i) => {
    if (item.figure) errors.push(...checkBlock(item.figure, `x.cases[${i}].figure`, "figure"));
    if (!hasNumber(item.result) && !item.metrics?.length) warnings.push(`x.cases[${i}] "${item.id}": the result has no number — ask the person for one before publishing`);
  });

  const ids = data.x.cases?.map((item) => item.id) ?? [];
  const duplicate = ids.find((id, i) => ids.indexOf(id) !== i);
  if (duplicate) errors.push(`x.cases: id "${duplicate}" is used twice`);

  data.x.page.blocks.forEach((block, i) => {
    const only = block.type === "cases" ? (block.props?.only as string[] | undefined) : undefined;
    for (const id of only ?? []) if (!ids.includes(id)) errors.push(`x.page.blocks[${i}].props.only: no case with id "${id}"`);
  });

  const employers = new Set(data.work?.map((job) => job.name));
  data.x.stack?.forEach((group, g) =>
    group.items.forEach((item, i) => {
      for (const name of item.at ?? [])
        if (!employers.has(name)) warnings.push(`x.stack[${g}].items[${i}].at: "${name}" is not a work[].name, so its dot has no colour — fix the name or drop it`);
    }),
  );

  const prose = proseFindings(data);
  errors.push(...prose.errors);
  warnings.push(...lookWarnings(data), ...prose.warnings);

  return { errors, warnings };
}

function lookWarnings(data: PageData): string[] {
  const look = resolveLook(data.x.theme);
  const out: string[] = [];
  if (look.hero === "number" && !data.x.hero?.facts?.length) out.push("x.theme: the number hero needs x.hero.facts[0]; it falls back to the plain hero");
  if (look.hero === "timeline" && !data.work?.some((job) => job.startDate)) out.push("x.theme: the timeline hero needs work[] with startDate; the strip stays empty");
  if (look.hero === "portrait" && !data.basics.image) out.push("x.theme: the portrait hero has no basics.image and shows initials instead");
  return out;
}

const EMAIL = /[\w.+-]+@[\w-]+\.[\w.]+/;
const PHONE = /\+\d[\d\s()-]{7,}\d/;
const LINK = /(https?:\/\/|t\.me\/|(^|\s)@\w{3,})/;

function proseOf(data: PageData): [string, string | undefined][] {
  const out: [string, string | undefined][] = [
    ["basics.label", data.basics.label],
    ["basics.summary", data.basics.summary],
    ["x.hero.eyebrow", data.x.hero?.eyebrow],
    ["x.hero.value", data.x.hero?.value],
    ["x.contact.title", data.x.contact?.title],
    ["x.contact.text", data.x.contact?.text],
  ];
  data.x.hero?.facts?.forEach((fact, i) => out.push([`x.hero.facts[${i}].label`, fact.label]));
  data.work?.forEach((job, i) => out.push([`work[${i}].summary`, job.summary]));
  data.x.recommendations?.forEach((rec, i) => out.push([`x.recommendations[${i}].text`, rec.text]));
  data.x.cases?.forEach((item, i) => {
    const at = `x.cases[${i}]`;
    out.push([`${at}.title`, item.title], [`${at}.problem`, item.problem], [`${at}.decision`, item.decision]);
    out.push([`${at}.why.argument`, item.why.argument], [`${at}.result`, item.result]);
    item.why.alternatives?.forEach((alt, j) => out.push([`${at}.why.alternatives[${j}]`, `${alt.option} ${alt.rejected}`]));
  });
  return out;
}

// Contact flags strip structured fields only; a contact typed into prose would slip past them,
// so a hidden email or phone in text stops the build.
function proseFindings(data: PageData): Report {
  const contacts = data.x.privacy?.contacts ?? {};
  const report: Report = { errors: [], warnings: [] };
  for (const [at, text] of proseOf(data)) {
    if (!text) continue;
    if (EMAIL.test(text) && !contacts.email) report.errors.push(`${at} contains an email, but x.privacy.contacts.email is off — remove it from the text`);
    if (PHONE.test(text) && !contacts.phone) report.errors.push(`${at} contains a phone number, but x.privacy.contacts.phone is off — remove it from the text`);
    if (LINK.test(text)) report.warnings.push(`${at} contains a link or @handle; contact flags do not cover free text — check it is allowed`);
  }
  return report;
}

export function assertValid(input: unknown, source: string, themeNames: string[] = []): PageData {
  const { errors, warnings } = validate(input, themeNames);
  for (const warning of warnings) console.warn(`[personal-page] ${source}: ${warning}`);
  if (errors.length) throw new Error(`[personal-page] ${source} does not match the schema:\n  ${errors.join("\n  ")}`);
  return input as PageData;
}
