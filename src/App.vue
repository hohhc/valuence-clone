<script setup lang="ts">
import TheHeader from './components/layout/TheHeader.vue'
import TheFooter from './components/layout/TheFooter.vue'
import PageLoader from './components/ui/PageLoader.vue'
import RecruitCTASection from './components/sections/RecruitCTASection.vue'
</script>

<template>
  <div id="top">
    <PageLoader />
    <TheHeader />
    <main>
      <router-view />
    </main>
    <!-- 本家どおり、全ページ共通でフッター直前に Recruit CTA -->
    <RecruitCTASection />
    <TheFooter />
  </div>
</template>
