import Ajv, { type ErrorObject, type ValidateFunction } from "ajv";
import catalog from "../../blocks.json";
import schema from "../../schema/data.schema.json";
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

  return { errors, warnings };
}

export function assertValid(input: unknown, source: string): PageData {
  const { errors, warnings } = validate(input);
  for (const warning of warnings) console.warn(`[personal-page] ${source}: ${warning}`);
  if (errors.length) throw new Error(`[personal-page] ${source} does not match the schema:\n  ${errors.join("\n  ")}`);
  return input as PageData;
}
