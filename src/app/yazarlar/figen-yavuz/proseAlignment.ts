/** Preserve natural spacing in captions, cards and short passages. */
export function proseAlignment(value?:string):"prose"|"short" {
 const text=(value||"").trim();
 return text.length>=160 && text.split(/\s+/).length>=24 && !/\n/.test(text) ? "prose" : "short";
}
