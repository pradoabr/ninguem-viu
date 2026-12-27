export const EM_PARTES = "(max-aspect-ratio:1/1), (max-height:520px)"
export const semViuva = (t: string) => t.replace(/ (?=[^ ]*$)/, "\u00a0").replace(/(\p{L})-(?=\p{L})/gu, "$1-\u2060")
