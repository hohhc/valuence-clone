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
        <div :key="activeKey" class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="item in activeCategory.items"
            :key="item.nameEn"
            class="group overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-xl"
          >
            <div class="aspect-[3/2] overflow-hidden">
              <img
                :src="item.image"
                :alt="item.nameEn"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div class="p-6">
              <h3 class="text-lg font-bold text-val-black">{{ item.nameEn }}</h3>
              <p class="mt-1 text-xs text-val-gray">{{ item.nameJa }}</p>
              <p class="mt-3 text-sm leading-relaxed text-val-muted">{{ item.description }}</p>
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
