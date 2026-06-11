<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { useCountUp } from '../../composables/useCountUp'

const props = defineProps<{
  target: number
  decimals: number
  suffix: string
}>()

const { display, start } = useCountUp(props.target, props.decimals, props.suffix)
const el = ref<HTMLElement | null>(null)
let fallback: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  // フォールバック: 何があっても2.5秒後には必ずカウントアップを開始（数字が0のまま残らない）
  fallback = setTimeout(start, 2500)

  if (typeof IntersectionObserver === 'undefined') {
    start()
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        start()
        io.disconnect()
      }
    },
    { threshold: 0.3 },
  )
  if (el.value) io.observe(el.value)
})

onBeforeUnmount(() => fallback && clearTimeout(fallback))
</script>

<template>
  <span ref="el" class="tabular-nums">{{ display }}</span>
</template>
