
<template>
  <div>
    <v-app-bar color="primary" density="compact">
      <v-app-bar-nav-icon @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
      <v-toolbar-title>APP SISTEMA SOLAR</v-toolbar-title>
      <v-spacer></v-spacer>
      <div class="hidden-sm-and-down">
        <v-btn to="/" text>Inicio</v-btn>
        <v-btn to="/contenido" text>Orbital Strike</v-btn>
        <v-btn to="/actividades" text>Actividades</v-btn>
        <v-btn to="/simulador" text>Simulador</v-btn> <!-- Añadido -->
        <v-btn to="/login" text>Login</v-btn>
      </div>
    </v-app-bar>

    <v-navigation-drawer v-model="drawer" temporary>
      <v-list>
        <v-list-item prepend-icon="mdi-home" to="/" title="Inicio"></v-list-item>
        <v-list-item prepend-icon="mdi-lightbulb-on" to="/contenido" title="Contenido"></v-list-item>
        <v-list-item prepend-icon="mdi-run" to="/actividades" title="Actividades"></v-list-item>
        <v-list-item prepend-icon="mdi-rocket-launch" to="/simulador" title="Simulador"></v-list-item> <!-- Añadido -->
        <v-divider></v-divider>
        <v-list-item prepend-icon="mdi-login" to="/login" title="Login"></v-list-item>
      </v-list>
    </v-navigation-drawer>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const drawer = ref(false)
</script>

<style scoped>
.hidden-sm-and-down {
  display: none;
}

@media (min-width: 960px) {
  .hidden-sm-and-down {
    display: block;
  }
}
</style>
