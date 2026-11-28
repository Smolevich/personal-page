import Ajv, { type ErrorObject, type ValidateFunction } from "ajv";
import catalog from "../../blocks.json";
import schema from "../../schema/data.schema.json";
import { resolveLook } from "./look";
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

export function validate(input: unknown): Report {
  if (!validateData(input)) return { errors: describe("data", validateData.errors), warnings: [] };
  const data = input as unknown as PageData;
  const errors: string[] = [];
  const warnings: string[] = [];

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

  warnings.push(...lookWarnings(data), ...proseWarnings(data));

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
const LINK = /(https?:\/\/|t\.me\/|(^|\s)@\w{3,})/;

// Contact flags strip structured fields; a contact typed into prose would slip past them.
function proseWarnings(data: PageData): string[] {
  const contacts = data.x.privacy?.contacts ?? {};
  const prose: [string, string | undefined][] = [
    ["basics.summary", data.basics.summary],
    ["x.hero.value", data.x.hero?.value],
    ["x.contact.title", data.x.contact?.title],
    ["x.contact.text", data.x.contact?.text],
  ];
  const out: string[] = [];
  for (const [at, text] of prose) {
    if (!text) continue;
    if (EMAIL.test(text) && !contacts.email) out.push(`${at} contains an email, but x.privacy.contacts.email is off — remove it from the text`);
    if (LINK.test(text)) out.push(`${at} contains a link or @handle; contact flags do not cover free text — check it is allowed`);
  }
  return out;
}

export function assertValid(input: unknown, source: string): PageData {
  const { errors, warnings } = validate(input);
  for (const warning of warnings) console.warn(`[personal-page] ${source}: ${warning}`);
  if (errors.length) throw new Error(`[personal-page] ${source} does not match the schema:\n  ${errors.join("\n  ")}`);
  return input as PageData;
}
