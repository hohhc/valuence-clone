<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useHeaderScroll } from '@/composables/useHeaderScroll'
import BaseLogo from '@/components/ui/BaseLogo.vue'
import { NAV_ITEMS } from '@/components/layout/navItems'

const { scrolled, hidden } = useHeaderScroll()
const route = useRoute()
const mobileOpen = ref(false)
const openMenu = ref<string | null>(null)

// 言語切替: JP=clone(/) / EN=本家英語サイト（clone未再現のため外部）
const EN_URL = 'https://www.valuence.inc/en/'

// トップページのみヒーロー上で透過。下層ページは常にソリッド(可読性のため)。
const isHome = computed(() => route.path === '/')
const activeItem = computed(() => NAV_ITEMS.find((i) => i.label === openMenu.value) ?? null)
const menuOpen = computed(() => activeItem.value !== null && !!activeItem.value.children)
const solid = computed(() => scrolled.value || menuOpen.value || !isHome.value)
const darkText = computed(() => solid.value)
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ease-out"
    :class="[
      solid ? 'bg-white' : 'bg-transparent',
      darkText ? 'border-black/10' : 'border-white/50',
      hidden && !mobileOpen && !menuOpen ? '-translate-y-full' : 'translate-y-0',
    ]"
    @mouseleave="openMenu = null"
  >
    <div class="container-bleed flex h-[72px] items-center justify-between">
      <BaseLogo :dark="darkText" />

      <!-- 右寄せグループ: ナビ + Contact/言語/検索（本家どおり右に寄せる） -->
      <div class="flex items-center gap-5 lg:gap-7">
        <!-- PC nav -->
        <nav class="hidden items-center lg:flex">
        <div
          v-for="item in NAV_ITEMS"
          :key="item.label"
          @mouseenter="openMenu = item.label"
        >
          <router-link
            :to="item.href"
            class="px-3 text-[12px] font-medium tracking-wide transition-colors duration-300"
            :class="darkText ? 'text-val-black hover:text-val-green' : 'text-white/90 hover:text-white'"
            @click="openMenu = null"
          >
            {{ item.label }}
          </router-link>
        </div>
      </nav>

      <div class="flex items-center gap-3 md:gap-4">
        <router-link to="/contact" class="btn-pill ml-3 hidden h-[34px] w-[150px] border text-[12px] md:inline-flex"
          :class="darkText ? 'border-val-black text-val-black hover:bg-val-black hover:text-white' : 'border-white text-white hover:bg-white hover:text-val-black'"
        >
          Contact
        </router-link>
        <div class="flex items-center gap-1 text-[12px] font-semibold tracking-widest" :class="darkText ? 'text-val-black' : 'text-white'">
          <router-link to="/" aria-label="日本語">JP</router-link>
          <span class="opacity-40">|</span>
          <a :href="EN_URL" target="_blank" rel="noopener" class="opacity-50 transition-opacity hover:opacity-100" aria-label="English">EN</a>
        </div>
        <button class="hidden md:block" :class="darkText ? 'text-val-black' : 'text-white'" aria-label="検索">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
        </button>

        <!-- hamburger -->
        <button class="flex h-8 w-8 flex-col items-center justify-center gap-[5px] lg:hidden" :aria-expanded="mobileOpen" aria-label="メニュー" @click="mobileOpen = !mobileOpen">
          <span class="block h-[2px] w-6 transition-all duration-300" :class="[darkText || mobileOpen ? 'bg-val-black' : 'bg-white', mobileOpen ? 'translate-y-[7px] rotate-45' : '']" />
          <span class="block h-[2px] w-6 transition-all duration-300" :class="[darkText || mobileOpen ? 'bg-val-black' : 'bg-white', mobileOpen ? 'opacity-0' : '']" />
          <span class="block h-[2px] w-6 transition-all duration-300" :class="[darkText || mobileOpen ? 'bg-val-black' : 'bg-white', mobileOpen ? '-translate-y-[7px] -rotate-45' : '']" />
        </button>
        </div>
      </div>
    </div>

    <!-- full-width megamenu panel (本家実測: 全幅 / pad 90px 70px / 1文字単位ではなくフェードイン ~0.27s) -->
    <transition
      enter-active-class="transition-opacity duration-[270ms] ease-out"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-200 ease-in"
      leave-to-class="opacity-0"
    >
      <div
        v-if="menuOpen"
        class="absolute inset-x-0 top-full hidden border-t border-black/5 bg-white/95 backdrop-blur-sm lg:block"
        @mouseenter="openMenu = activeItem!.label"
      >
        <div class="container-bleed flex gap-10 pb-[60px] pt-[60px]">
          <!-- title (本家実測: en 18px/600, ja 10px/500 + 矢印アイコン) -->
          <router-link :to="activeItem!.href" class="group/t w-[180px] shrink-0" @click="openMenu = null">
            <p class="text-[18px] font-semibold tracking-tight text-val-black">{{ activeItem!.label }}</p>
            <p class="mt-1 flex items-center gap-1.5 text-[10px] font-medium tracking-wide text-val-gray">
              {{ activeItem!.ja }}
              <svg class="transition-transform group-hover/t:translate-x-0.5" width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor" stroke-width="1">
                <path d="M0 4h13M10 1l3 3-3 3" />
              </svg>
            </p>
          </router-link>
          <!-- item grid: main link(罫線付) + 入れ子サブリンク -->
          <div class="grid flex-1 grid-cols-2 gap-x-10 gap-y-0 sm:grid-cols-3 lg:grid-cols-5">
            <div v-for="child in activeItem!.children" :key="child.label" class="border-t border-black/10 pt-3.5">
              <router-link :to="child.href" class="block pb-3.5 text-[12px] leading-[1.8] text-val-black transition-colors hover:text-val-green" @click="openMenu = null">
                {{ child.label }}
              </router-link>
              <ul v-if="child.subs && child.subs.length" class="-mt-1 space-y-1.5 pb-3">
                <li v-for="s in child.subs" :key="s">
                  <router-link :to="child.href" class="text-[12px] leading-[1.5] text-val-gray transition-colors hover:text-val-green" @click="openMenu = null">{{ s }}</router-link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- mobile overlay -->
    <transition enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0" leave-active-class="transition duration-200 ease-in" leave-to-class="opacity-0">
      <div v-if="mobileOpen" class="fixed inset-0 top-[72px] z-40 overflow-y-auto bg-white lg:hidden">
        <nav class="container-val flex flex-col py-6">
          <router-link v-for="item in NAV_ITEMS" :key="item.label" :to="item.href" class="border-b border-black/5 py-4 text-lg font-medium text-val-black" @click="mobileOpen = false">
            {{ item.label }}
          </router-link>
          <router-link to="/contact" class="btn-pill mt-8 h-[50px] w-full bg-val-black text-white" @click="mobileOpen = false">Contact</router-link>
        </nav>
      </div>
    </transition>
  </header>
</template>
