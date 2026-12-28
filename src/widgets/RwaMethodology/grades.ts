/** Rating scale: grade, total range, lowest rounded total of the band. */
export const GRADES = [
  ['C', '<20', 0],
  ['CC', '20–29', 20],
  ['CCC', '30–39', 30],
  ['B', '40–49', 40],
  ['BB', '50–59', 50],
  ['BBB', '60–69', 60],
  ['A', '70–79', 70],
  ['AA', '80–89', 80],
  ['AAA', '90–100', 90],
] as const

/** Criterion scores 0–3, coloured by the grade they lean towards. */
export const SCALE = [
  ['0', 'C'],
  ['1', 'B'],
  ['1.5', 'BBB'],
  ['2', 'AA'],
  ['3', 'AAA'],
] as const

/** Replaces the Russian text of a mockup illustration with the locale's strings. */
export function localizeSvg(svg: string, dict: Record<string, string>) {
  return svg
    .replace(/aria-label="([^"]*)"/g, (match, text: string) => (dict[text] ? `aria-label="${dict[text]}"` : match))
    .replace(/>([^<>]+)</g, (match, text: string) => {
      const key = text.trim()
      return dict[key] ? match.replace(key, dict[key]) : match
    })
}
