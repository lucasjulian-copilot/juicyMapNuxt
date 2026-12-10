<script setup lang="ts">
useHead({
  htmlAttrs: {
    lang: "fr",
  },
});
</script>

<template>
  <UApp>
    <Navbar />
    <main class="relative min-h-screen w-full">
      <NuxtPage />
    </main>
  </UApp>
</template>
