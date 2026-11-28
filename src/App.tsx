import type { PageData } from "./lib/types";

export function App({ data }: { data: PageData }) {
  return (
    <main className="wrap">
      <h1>{data.basics.name}</h1>
      {data.basics.label && <p>{data.basics.label}</p>}
    </main>
  );
}
