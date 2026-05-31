<template>
  <v-app>
    <Menu />
    <v-main>
      <slot />
    </v-main>
    <client-only>
      <Footer />
    </client-only>
  </v-app>
</template>

<script setup>
import Menu from '../components/Menu.vue'
import Footer from '../components/Footer.vue'
</script>

<style scoped>
/* Tus estilos aquí */
</style>