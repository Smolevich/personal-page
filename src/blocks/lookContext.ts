import { createContext, useContext } from "react";
import { resolveLook, type Look } from "../lib/look";

export const LookContext = createContext<Look>(resolveLook(undefined));
export const useLook = () => useContext(LookContext);
