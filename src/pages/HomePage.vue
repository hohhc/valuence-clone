<script setup lang="ts">
import HeroSection from '../components/sections/HeroSection.vue'
import BusinessSection from '../components/sections/BusinessSection.vue'
import CompanySection from '../components/sections/CompanySection.vue'
import GlobalActionSection from '../components/sections/GlobalActionSection.vue'
import NumbersSection from '../components/sections/NumbersSection.vue'
import NewsSection from '../components/sections/NewsSection.vue'
import GroupSection from '../components/sections/GroupSection.vue'
import RecruitCTASection from '../components/sections/RecruitCTASection.vue'
</script>

<template>
  <!-- HeroSection には Philosophy パネル(#philosophy)がピン留めで内包される -->
  <HeroSection />
  <BusinessSection />
  <CompanySection />
  <GlobalActionSection />
  <NumbersSection />
  <NewsSection />
  <GroupSection />
  <!-- 本家どおり Group〜footer 間の Recruit バナー（home 限定） -->
  <RecruitCTASection />
</template>
