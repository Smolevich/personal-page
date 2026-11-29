import { STYLES } from "./lib/look";
import { screenshotOf, THEMES } from "./lib/themes";

const builtinShots = import.meta.glob<string>("/docs/img/look-*.png", { eager: true, query: "?url", import: "default" });

export interface GalleryItem {
  name: string;
  label: string;
  author: string;
  shot?: string;
  description?: string;
}

export const galleryItems = (): GalleryItem[] => [
  ...Object.entries(STYLES).map(([name, style]) => ({ name, label: style.label, author: "built-in", shot: builtinShots[`/docs/img/look-${name}.png`] })),
  ...THEMES.map((theme) => ({ name: theme.name, label: theme.label, author: theme.author, shot: screenshotOf(theme.name), description: theme.description })),
];

export function Gallery({ items }: { items: GalleryItem[] }) {
  return (
    <div className="pp gallery" data-skin="paper">
      <header>
        <h1>Галерея тем</h1>
        <p>
          Каждая тема открывается на демо-странице. Своя тема — папка в <code>themes/</code>, как её сделать — в{" "}
          <a href="https://github.com/Smolevich/personal-page/blob/main/CONTRIBUTING.ru.md">CONTRIBUTING</a>.
        </p>
      </header>
      <ul>
        {items.map((item) => (
          <li key={item.name}>
            <a href={`./?style=${item.name}`}>
              {item.shot && <img src={item.shot} alt={`Тема ${item.label}`} loading="lazy" width="960" height="666" />}
              <b>{item.label}</b>
            </a>
            <span>
              <code>?style={item.name}</code> · {item.author}
            </span>
            {item.description && <small>{item.description}</small>}
          </li>
        ))}
      </ul>
    </div>
  );
}
