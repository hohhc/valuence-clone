<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useCountUp } from '../../composables/useCountUp'

const props = defineProps<{
  target: number
  decimals: number
  suffix: string
}>()

const { display, start } = useCountUp(props.target, props.decimals, props.suffix)
const el = ref<HTMLElement | null>(null)

onMounted(() => {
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
    { threshold: 0.4 },
  )
  if (el.value) io.observe(el.value)
})
</script>

<template>
  <span ref="el" class="tabular-nums">{{ display }}</span>
</template>
