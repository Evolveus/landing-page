import { renderToString } from "react-dom/server";
import App from "./App.jsx";

// Used only at build time (scripts/prerender.mjs) to write each page's
// HTML into dist, so crawlers and link previews see the text without JS.
export function render() {
  return renderToString(<App />);
}
