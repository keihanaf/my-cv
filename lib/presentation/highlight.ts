import hljs from "highlight.js/lib/core";
import typescript from "highlight.js/lib/languages/typescript";

hljs.registerLanguage("typescript", typescript);

// Only called with the repository's fixed TypeScript samples.
export function highlightTypeScript(code: string) {
  return hljs.highlight(code, { language: "typescript" }).value;
}
