// Number-input helpers shared by single-page calculators: digits only (optional decimals),
// space-grouped thousands while typing, hard upper cap.

/** Group integer digits with a plain space: `200000` -> `200 000`. */
export function groupThousands(raw: string): string {
  const parts = String(raw).split('.')
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return parts.join('.')
}

/** Group with a non-breaking space for display copy (`EUR 200 000`). */
export function formatGrouped(n: number): string {
  return groupThousands(String(n)).replace(/ /g, '\u00a0')
}

/** Strip disallowed characters, collapse extra dots, cap decimal places and trim leading zeros. */
export function cleanNumberInput(text: string, decimals = 0): string {
  let s = String(text).replace(decimals > 0 ? /[^0-9.]/g : /[^0-9]/g, '')
  if (decimals > 0) {
    const dot = s.indexOf('.')
    if (dot >= 0) {
      s = s.slice(0, dot + 1) + s.slice(dot + 1).replace(/\./g, '').slice(0, decimals)
    }
  }
  const parts = s.split('.')
  parts[0] = parts[0].replace(/^0+(?=\d)/, '')
  return parts.join('.')
}
