
<template>
  <div class="main-container">
    <h1>Simulador de Órbita en Tiempo Real</h1>
    <div v-if="!store.loading">
      <ClientOnly>
        <!-- Control de la simulación -->
        <OrbitControl v-model="store.orbitSpeed" />
        
        <!-- Visualización del sistema solar -->
        <SolarSystem 
          v-model="store.orbitSpeed" 
          :selected-planet="store.selectedPlanet"
        />
      </ClientOnly>
    </div>
    <div v-else>
      <p>Cargando simulación...</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted, watch } from 'vue';
import { useOrbitStore, useDebouncedSave } from '~/stores/orbit';
import OrbitControl from '~/components/OrbitControl.vue';
import SolarSystem from '~/components/SolarSystem.vue';
import { useNuxtApp } from '#app';

// Inicializar el store de Pinia
const store = useOrbitStore();

// Obtener la instancia de Nuxt y la base de datos
const { $db } = useNuxtApp();

// Crear la función de guardado con debounce, pasando la instancia de la BD
const debouncedSave = useDebouncedSave(store, $db);

// --- Ciclo de vida ---
onMounted(() => {
  // Iniciar la sincronización con Firestore solo en el cliente
  if (process.client) {
    store.syncState($db);
  }
});

// --- Observadores ---
// Observa cambios en el estado y los guarda en Firebase
watch(
  () => [store.orbitSpeed, store.selectedPlanet, store.isPlaying],
  () => {
    // No guardar durante la carga inicial o si no estamos en el cliente
    if (process.client && !store.loading) {
      debouncedSave();
    }
  },
  { deep: true }
);
</script>

<style scoped>
.main-container {
  font-family: Arial, sans-serif;
  max-width: 800px;
  margin: 20px auto;
  padding: 1rem;
  background-color: #1e1e1e;
  color: white;
  border-radius: 8px;
  text-align: center;
}
h1 {
  color: #FFD700;
}
p {
  font-size: 1.2rem;
}
</style>
