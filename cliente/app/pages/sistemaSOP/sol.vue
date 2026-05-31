<template>
  <v-container>
    <v-card>
      <v-img
        src="https://tse2.mm.bing.net/th/id/OIP.5M8ggJsJkTq_JByjtHKIpAHaHH?rs=1&pid=ImgDetMain&o=7&rm=3"
        height="300px"
      ></v-img>
      <v-card-title class="text-h4">El Sol</v-card-title>
      <v-card-text>
        <p class="text-h6">Características Principales:</p>
        <ul>
          <li v-for="characteristic in mainCharacteristics" :key="characteristic.name">
            <strong>{{ characteristic.name }}:</strong> {{ characteristic.value }}
          </li>
        </ul>
        <v-btn @click="toggleExtraInfo" class="mt-4">
          {{ showExtraInfo ? 'Ocultar' : 'Mostrar' }} más información
        </v-btn>
        <div v-if="showExtraInfo" class="mt-4">
          <p class="text-h6">Datos Curiosos:</p>
          <p>{{ funFact() }}</p>
        </div>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref } from 'vue';

const showExtraInfo = ref(false);

function getMainCharacteristics() {
  return [
    { name: 'Diámetro', value: '1.39 millones de km' },
    { name: 'Masa', value: '1.989 × 10^30 kg (aproximadamente 333,000 veces la de la Tierra)' },
    { name: 'Temperatura de la superficie', value: 'Aproximadamente 5,505 °C' },
    { name: 'Composición', value: '74% Hidrógeno, 24% Helio, 2% otros elementos' }
  ];
}

const mainCharacteristics = getMainCharacteristics();

function toggleExtraInfo() {
  showExtraInfo.value = !showExtraInfo.value;
}

function funFact() {
  const facts = [
    "La luz del Sol tarda unos 8 minutos y 20 segundos en llegar a la Tierra.",
    "El Sol es tan grande que podrías meter aproximadamente 1.3 millones de planetas Tierra dentro de él.",
    "El Sol es una esfera casi perfecta de plasma caliente."
  ];
  return facts[Math.floor(Math.random() * facts.length)];
}
</script>

<style scoped>
ul {
  list-style-type: none;
  padding-left: 0;
}
li {
  margin-bottom: 8px;
}
</style>
