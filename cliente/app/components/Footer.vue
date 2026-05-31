<template>
  <v-footer app color="black">
    <div class="d-flex w-100 align-center px-4">
      <strong>UNIVERSIDAD DE CORDOBA</strong>

      <v-spacer></v-spacer>

      <div class="d-flex ga-2">
        <v-btn
          v-for="icon in icons"
          :key="icon"
          :icon="icon"
          size="small"
          variant="plain"
        ></v-btn>
      </div>
    </div>
  </v-footer>
</template>

<script setup>
  const icons = [
    'mdi-facebook',
    'mdi-twitter',
    'mdi-linkedin',
    'mdi-instagram',
  ]
</script>