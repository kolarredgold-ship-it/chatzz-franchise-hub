/** Formats brand copy without changing URLs or repeating an existing symbol. */
export function withBrandTrademark(text: string): string {
  return text.replace(/\bBangarpet Chatzz\b(?![™®])/gi, "$&™");
}