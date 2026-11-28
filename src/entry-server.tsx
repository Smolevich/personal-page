import { renderToString } from "react-dom/server";
import data from "virtual:page-data";
import { App } from "./App";
import { headHtml } from "./lib/head";

export function render() {
  return { html: renderToString(<App data={data} />), head: headHtml(data) };
}
