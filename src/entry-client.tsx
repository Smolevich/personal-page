import { hydrateRoot } from "react-dom/client";
import data from "virtual:page-data";
import { App } from "./App";
import "./theme/tokens.css";

hydrateRoot(document.getElementById("root")!, <App data={data} />);
