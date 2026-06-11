<script setup lang="ts">
import { ref, computed } from 'vue'
import { useContainer } from '../../composables/useContainer'
import SectionHeading from '../ui/SectionHeading.vue'
import type { BusinessCategoryKey } from '../../models/entities'

const { getBusinessCategories } = useContainer()
const categories = getBusinessCategories.execute()

const activeKey = ref<BusinessCategoryKey>(categories[0].key)
const activeCategory = computed(
  () => categories.find((c) => c.key === activeKey.value) ?? categories[0],
)

const selectTab = (key: BusinessCategoryKey) => {
  activeKey.value = key
}
</script>

<template>
  <section id="business" class="bg-white py-24 md:py-32">
    <div class="container-val">
      <SectionHeading label="Business" title-en="Our Business" title-ja="8つの事業領域で価値を循環させる" />

      <!-- tabs -->
      <div class="no-scrollbar -mx-6 mb-12 flex gap-2 overflow-x-auto px-6 md:flex-wrap md:gap-3">
        <button
          v-for="cat in categories"
          :key="cat.key"
          class="btn-pill h-[42px] shrink-0 px-6 text-sm transition-all duration-300"
          :class="
            activeKey === cat.key
              ? 'bg-val-black text-white'
              : 'border border-black/15 text-val-gray hover:border-val-black hover:text-val-black'
          "
          @click="selectTab(cat.key)"
        >
          {{ cat.labelEn }}
        </button>
      </div>

      <!-- cards -->
      <transition name="fade" mode="out-in">
        <div :key="activeKey" class="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <article v-for="item in activeCategory.items" :key="item.nameEn" class="group cursor-pointer">
            <!-- 縦長画像 + ダークオーバーレイ + 白ロゴ重ね -->
            <div class="relative aspect-[3/4] overflow-hidden rounded-md" style="background-color: #231815">
              <img
                :src="item.image"
                :alt="item.nameEn"
                loading="lazy"
                class="absolute inset-0 h-full w-full object-cover transition-transform duration-[800ms] group-hover:scale-105"
              />
              <div class="absolute inset-0" style="background-color: rgba(0, 0, 0, 0.4)" />
              <div class="absolute inset-0 flex items-center justify-center p-6">
                <h3 class="text-center text-2xl font-bold tracking-tight text-white drop-shadow">
                  {{ item.nameEn }}
                </h3>
              </div>
            </div>
            <!-- 下にブランド名テキスト -->
            <div class="mt-5">
              <h4 class="text-base font-bold text-val-black">{{ item.nameEn }}</h4>
              <p class="mt-1 text-xs text-val-gray">{{ item.nameJa }}</p>
              <p class="mt-2 text-sm leading-relaxed text-val-muted">{{ item.description }}</p>
            </div>
          </article>
        </div>
      </transition>
    </div>
  </section>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
