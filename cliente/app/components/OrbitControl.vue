
<template>
  <div class="orbit-controls">
    <label for="speed-slider">Velocidad de la Órbita: {{ speed.toFixed(1) }}x</label>
    <input
      type="range"
      id="speed-slider"
      min="0"
      max="10"
      step="0.1"
      v-model.number="speed"
    />
    <div class="buttons">
      <button @click="setSpeed(0)">Pausar</button>
      <button @click="setSpeed(1)">Normal (1x)</button>
      <button @click="setSpeed(5)">Rápido (5x)</button>
    </div>
  </div>
</template>

<script setup>
// Usar defineModel para crear una propiedad v-model bidireccional
const speed = defineModel({ type: Number, default: 1 });

function setSpeed(newSpeed) {
  speed.value = newSpeed;
}
</script>

<style scoped>
.orbit-controls {
  padding: 1rem;
  background-color: #2c2c2c;
  border-radius: 8px;
  color: white;
  margin-bottom: 1rem;
  text-align: center;
}
input[type="range"] {
  width: 80%;
  margin: 10px 0;
}
.buttons button {
  margin: 0 5px;
  padding: 8px 12px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  background-color: #4a4a4a;
  color: white;
}
.buttons button:hover {
  background-color: #6a6a6a;
}
</style>
