<script setup lang="ts">
import TheHeader from './components/layout/TheHeader.vue'
import TheFooter from './components/layout/TheFooter.vue'
import PageLoader from './components/ui/PageLoader.vue'
</script>

<template>
  <div id="top">
    <PageLoader />
    <TheHeader />
    <main>
      <router-view />
    </main>
    <!-- Recruit CTA は本家どおり home の Group〜footer 間のみ（HomePage 内でマウント） -->
    <TheFooter />
  </div>
</template>
