import { ref, onMounted, onBeforeUnmount } from 'vue'

/** YYYY.MM.DD と HH:MM:SS の整形 */
export function formatDateTime(d: Date): { date: string; time: string } {
  const pad = (n: number) => String(n).padStart(2, '0')
  const date = `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())}`
  const time = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
  return { date, time }
}

/** ヒーロー左下のリアルタイム日時 */
export function useDateTime() {
  const date = ref('')
  const time = ref('')
  let timer: ReturnType<typeof setInterval> | undefined

  const tick = () => {
    const f = formatDateTime(new Date())
    date.value = f.date
    time.value = f.time
  }

  onMounted(() => {
    tick()
    timer = setInterval(tick, 1000)
  })
  onBeforeUnmount(() => timer && clearInterval(timer))

  return { date, time }
}
