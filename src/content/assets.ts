/**
 * 本家からローカル取得した実アセット（public/assets/v/）への参照。
 */
const BASE = '/assets/v'

export const asset = (file: string): string => `${BASE}/${file}`

export const HERO_SLIDES = [
  asset('slider-home_01.webp'),
  asset('slider-home_02.webp'),
  asset('slider-home_03.webp'),
]

export const COVER = asset('home-cover.webp')
export const COMPANY_KV = asset('img_58.webp')
export const RECRUIT_KV = asset('kv_03.webp')
export const WORLD_MAP = asset('worldmap.svg')
