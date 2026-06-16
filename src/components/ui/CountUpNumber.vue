<script setup lang="ts">
import { computed } from 'vue'
import { StatValue } from '../../models/value-objects/StatValue'

const props = defineProps<{
  target: number
  decimals: number
  suffix: string
}>()

// 本家準拠: 本家のカウントアップは空スタブ（数値は静的表示）。よってクローンも静的に最終値を表示する。
const display = computed(() => StatValue.create(props.target, props.decimals, props.suffix).format())
</script>

<template>
  <span class="tabular-nums">{{ display }}</span>
</template>
