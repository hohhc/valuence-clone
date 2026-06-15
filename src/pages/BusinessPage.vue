<script setup lang="ts">
import PageHero from '../components/ui/PageHero.vue'
import BusinessSection from '../components/sections/BusinessSection.vue'
import { asset } from '../data/assets'
</script>

<template>
  <div>
    <PageHero
      title-en="Business"
      subtitle="リユースという言葉を、世の中のあたりまえに。そして、一人ひとりが大切なことにフォーカスできる社会へ。"
      :kv="asset('img_03.webp')"
    />
    <BusinessSection />
  </div>
</template>
