/**
 * ニュースカテゴリのドメイン（純関数）。ラベル ⇄ カテゴリの相互変換。
 * 旧 value-objects/CategoryBadge の振る舞いを純関数として保持。未知ラベルは
 * プレスリリースにフォールバック。
 */
export enum NewsCategory {
  PRESS_RELEASE = 'PRESS_RELEASE',
  NOTICE = 'NOTICE',
  IR = 'IR',
  EVENT = 'EVENT',
}

const LABELS: Record<NewsCategory, string> = {
  [NewsCategory.PRESS_RELEASE]: 'プレスリリース',
  [NewsCategory.NOTICE]: 'お知らせ',
  [NewsCategory.IR]: 'IR',
  [NewsCategory.EVENT]: 'イベント',
}

const FROM_LABEL: Record<string, NewsCategory> = {
  プレスリリース: NewsCategory.PRESS_RELEASE,
  お知らせ: NewsCategory.NOTICE,
  IR: NewsCategory.IR,
  イベント: NewsCategory.EVENT,
}

export function categoryLabel(category: NewsCategory): string {
  return LABELS[category]
}

/** 未知の文字列は PRESS_RELEASE にフォールバック */
export function categoryFromLabel(label: string): NewsCategory {
  return FROM_LABEL[label] ?? NewsCategory.PRESS_RELEASE
}

/** 生ラベルを正規の表示ラベルへ正規化（旧 CategoryBadge.fromString(label).label 相当） */
export function normalizeCategoryLabel(label: string): string {
  return categoryLabel(categoryFromLabel(label))
}
