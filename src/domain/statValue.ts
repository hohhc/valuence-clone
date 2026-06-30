/**
 * 統計数値ドメイン（純関数）。カンマ区切り・小数桁・接尾辞で整形する。
 * 旧 value-objects/StatValue の振る舞いを純関数として保持。
 * カウントアップ途中値も同じ書式で整形できるよう value を引数に取る。
 */
export function formatStatValue(value: number, decimals = 0, suffix = ''): string {
  const fixed = value.toFixed(decimals)
  const [intPart, decPart] = fixed.split('.')
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  const numeric = decPart ? `${withCommas}.${decPart}` : withCommas
  return `${numeric}${suffix}`
}
