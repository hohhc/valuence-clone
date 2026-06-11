<script setup lang="ts">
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
</script>

<template>
  <div id="top">
    <!-- 起動演出のオーバーレイ。本文の表示は loader に依存させない（消えなくても本文は見える）。 -->
    <PageLoader />
    <TheHeader />
    <main>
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
