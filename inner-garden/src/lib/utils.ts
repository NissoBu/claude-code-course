import { createCn } from "cn/config"

/**
 * Class merger that knows our custom type scale (globals.css @theme).
 * Without this, `text-body` / `text-lead` / `text-h*` are mistaken for text *colors*
 * and silently drop classes like `text-primary-foreground` – breaking contrast.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: ["body", "lead", "h1", "h2", "h3", "h4", "display"] }],
    },
  },
})
