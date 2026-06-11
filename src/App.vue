<script setup lang="ts">
import { ref } from 'vue'
import TheHeader from './components/layout/TheHeader.vue'
import TheFooter from './components/layout/TheFooter.vue'
import PageLoader from './components/ui/PageLoader.vue'
import HeroSection from './components/sections/HeroSection.vue'
import PhilosophySection from './components/sections/PhilosophySection.vue'
import BusinessSection from './components/sections/BusinessSection.vue'
import CompanySection from './components/sections/CompanySection.vue'
import GlobalActionSection from './components/sections/GlobalActionSection.vue'
import NumbersSection from './components/sections/NumbersSection.vue'
import NewsSection from './components/sections/NewsSection.vue'
import GroupSection from './components/sections/GroupSection.vue'
import RecruitCTASection from './components/sections/RecruitCTASection.vue'

const loaded = ref(false)
</script>

<template>
  <div id="top">
    <PageLoader @done="loaded = true" />
    <TheHeader />
    <main class="transition-opacity duration-700" :class="loaded ? 'opacity-100' : 'opacity-0'">
      <HeroSection />
      <PhilosophySection />
      <BusinessSection />
      <CompanySection />
      <GlobalActionSection />
      <NumbersSection />
      <NewsSection />
      <GroupSection />
      <RecruitCTASection />
    </main>
    <TheFooter />
  </div>
</template>
