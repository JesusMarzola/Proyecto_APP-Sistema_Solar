<template>
    <v-container>
      <v-card>
        <v-img
          src="https://cdn.mos.cms.futurecdn.net/BSPnH7exyqzuxPxtyt3bbh.jpg"
          height="300px"
          alt="Imagen de Venus"
        ></v-img>
  
        <v-card-title class="text-h4">Venus</v-card-title>
  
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
      { name: 'Diámetro', value: '12,104 km' },
      { name: 'Masa', value: '4.87 × 10^24 kg' },
      { name: 'Temperatura', value: 'Aproximadamente 465 °C (el planeta más caliente)' },
      { name: 'Composición', value: 'Rocoso con atmósfera densa rica en dióxido de carbono' },
      { name: 'Tipo de planeta', value: 'Rocoso (terrestre)' }
    ];
  }
  
  const mainCharacteristics = getMainCharacteristics();
  
  function toggleExtraInfo() {
    showExtraInfo.value = !showExtraInfo.value;
  }
  
  function funFact() {
    const facts = [
      "Venus gira en dirección opuesta a la mayoría de los planetas.",
      "Un día en Venus dura más que un año en Venus.",
      "Es el objeto más brillante en el cielo después del Sol y la Luna.",
      "Su atmósfera es tan densa que provoca un fuerte efecto invernadero."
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