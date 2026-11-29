import { renderToString } from "react-dom/server";
import data from "virtual:page-data";
import { App } from "./App";
import { geoFiles, absoluteUrl } from "./lib/geo";
import { headHtml } from "./lib/head";

// site is the origin (https://you.github.io) when known; without it the markup carries no absolute URL.
export function render(site?: string, base = "/") {
  return {
    html: renderToString(<App data={data} />),
    head: headHtml(data, site ? absoluteUrl(site, base) : undefined),
    files: geoFiles(data, site, base),
  };
}
