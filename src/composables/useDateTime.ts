import { ref, onMounted, onBeforeUnmount } from 'vue'

const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

const pad = (n: number) => String(n).padStart(2, '0')

/** 旧フォーマット（YYYY.MM.DD / HH:MM:SS）— 後方互換のため維持 */
export function formatDateTime(d: Date): { date: string; time: string } {
  const date = `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())}`
  const time = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
  return { date, time }
}

/**
 * 本家ヒーロー形式:
 *   weekday  = "Friday"
 *   dateLong = "12 June 2026"
 *   time     = "01 57 AM"（コロンなし・12時間表記）
 */
export function formatHeroDateTime(d: Date): {
  weekday: string
  dateLong: string
  time: string
} {
  const weekday = WEEKDAYS[d.getDay()]
  const dateLong = `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
  const hours24 = d.getHours()
  const ampm = hours24 >= 12 ? 'PM' : 'AM'
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12
  const time = `${pad(hours12)} ${pad(d.getMinutes())} ${ampm}`
  return { weekday, dateLong, time }
}

/** ヒーロー左下のリアルタイム日時 */
export function useDateTime() {
  const weekday = ref('')
  const dateLong = ref('')
  const time = ref('')
  let timer: ReturnType<typeof setInterval> | undefined

  const tick = () => {
    const f = formatHeroDateTime(new Date())
    weekday.value = f.weekday
    dateLong.value = f.dateLong
    time.value = f.time
  }

  onMounted(() => {
    tick()
    timer = setInterval(tick, 1000)
  })
  onBeforeUnmount(() => timer && clearInterval(timer))

  return { weekday, dateLong, time }
}
