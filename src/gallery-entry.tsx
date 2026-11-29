import { createRoot } from "react-dom/client";
import { Gallery, galleryItems } from "./ThemeGallery";
import "./theme/tokens.css";
import "./theme/gallery.css";

createRoot(document.getElementById("root")!).render(<Gallery items={galleryItems()} />);
