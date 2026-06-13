<script setup lang="ts">
import { ref } from 'vue'
import { useHeaderScroll } from '../../composables/useHeaderScroll'
import BaseLogo from '../ui/BaseLogo.vue'
import { NAV_ITEMS } from './navItems'

const { scrolled, hidden } = useHeaderScroll()
const lang = ref<'JP' | 'EN'>('JP')
const mobileOpen = ref(false)
const openMenu = ref<string | null>(null)

const toggleLang = () => (lang.value = lang.value === 'JP' ? 'EN' : 'JP')
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out"
    :class="[
      scrolled ? 'bg-white shadow-[0_1px_0_rgba(0,0,0,0.06)]' : 'bg-transparent',
      hidden && !mobileOpen ? '-translate-y-full' : 'translate-y-0',
    ]"
  >
    <div class="container-val flex h-[72px] items-center justify-between">
      <BaseLogo :dark="scrolled" />

      <!-- PC nav -->
      <nav class="hidden items-center gap-7 lg:flex">
        <div
          v-for="item in NAV_ITEMS"
          :key="item.label"
          class="group relative"
          @mouseenter="openMenu = item.label"
          @mouseleave="openMenu = null"
        >
          <a
            :href="item.href"
            class="text-[12px] font-medium tracking-wide transition-colors duration-300"
            :class="scrolled ? 'text-val-black hover:text-val-green' : 'text-white/90 hover:text-white'"
          >
            {{ item.label }}
          </a>
          <!-- mega submenu -->
          <transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 -translate-y-1"
            leave-active-class="transition duration-150 ease-in"
            leave-to-class="opacity-0 -translate-y-1"
          >
            <div
              v-if="item.children && openMenu === item.label"
              class="absolute left-1/2 top-full -translate-x-1/2 pt-4"
            >
              <div class="min-w-[200px] rounded-md bg-white p-3 shadow-xl ring-1 ring-black/5">
                <a
                  v-for="child in item.children"
                  :key="child.label"
                  :href="child.href"
                  class="block whitespace-nowrap rounded px-3 py-2 text-[13px] text-val-black transition-colors hover:bg-val-green/5 hover:text-val-green"
                >
                  {{ child.label }}
                </a>
              </div>
            </div>
          </transition>
        </div>
      </nav>

      <!-- right cluster -->
      <div class="flex items-center gap-3 md:gap-4">
        <a
          href="#contact"
          class="btn-pill hidden h-[45px] w-[150px] border text-[12px] md:inline-flex"
          :class="scrolled
            ? 'border-val-black text-val-black hover:bg-val-black hover:text-white'
            : 'border-white text-white hover:bg-white hover:text-val-black'"
        >
          Contact
        </a>
        <button
          class="hidden text-xs font-semibold tracking-widest md:block"
          :class="scrolled ? 'text-val-black' : 'text-white'"
          @click="toggleLang"
        >
          {{ lang === 'JP' ? 'JP' : 'EN' }} <span class="opacity-40">|</span>
          <span class="opacity-40">{{ lang === 'JP' ? 'EN' : 'JP' }}</span>
        </button>
        <button
          class="hidden md:block"
          :class="scrolled ? 'text-val-black' : 'text-white'"
          aria-label="検索"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
          </svg>
        </button>

        <!-- hamburger -->
        <button
          class="flex h-8 w-8 flex-col items-center justify-center gap-[5px] lg:hidden"
          :aria-expanded="mobileOpen"
          aria-label="メニュー"
          @click="mobileOpen = !mobileOpen"
        >
          <span
            class="block h-[2px] w-6 transition-all duration-300"
            :class="[scrolled || mobileOpen ? 'bg-val-black' : 'bg-white', mobileOpen ? 'translate-y-[7px] rotate-45' : '']"
          />
          <span
            class="block h-[2px] w-6 transition-all duration-300"
            :class="[scrolled || mobileOpen ? 'bg-val-black' : 'bg-white', mobileOpen ? 'opacity-0' : '']"
          />
          <span
            class="block h-[2px] w-6 transition-all duration-300"
            :class="[scrolled || mobileOpen ? 'bg-val-black' : 'bg-white', mobileOpen ? '-translate-y-[7px] -rotate-45' : '']"
          />
        </button>
      </div>
    </div>

    <!-- mobile fullscreen overlay -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0"
      leave-active-class="transition duration-200 ease-in"
      leave-to-class="opacity-0"
    >
      <div v-if="mobileOpen" class="fixed inset-0 top-[72px] z-40 overflow-y-auto bg-white lg:hidden">
        <nav class="container-val flex flex-col py-6">
          <template v-for="item in NAV_ITEMS" :key="item.label">
            <a
              :href="item.href"
              class="border-b border-black/5 py-4 text-lg font-medium text-val-black"
              @click="mobileOpen = false"
            >
              {{ item.label }}
            </a>
          </template>
          <a
            href="#contact"
            class="btn-pill mt-8 h-[50px] w-full bg-val-black text-white"
            @click="mobileOpen = false"
          >
            Contact
          </a>
        </nav>
      </div>
    </transition>
  </header>
</template>
