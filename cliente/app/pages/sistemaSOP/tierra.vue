<template>
    <v-container>
      <v-card>
        <v-img
          src="https://tse2.mm.bing.net/th/id/OIP.qVViaiga9Vkb27rYXcpU4QHaD9?rs=1&pid=ImgDetMain&o=7&rm=3"
          height="300px"
          alt="Imagen de la Tierra"
        ></v-img>
  
        <v-card-title class="text-h4">La Tierra</v-card-title>
  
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
      { name: 'Diámetro', value: '12,742 km' },
      { name: 'Masa', value: '5.97 × 10^24 kg' },
      { name: 'Temperatura', value: 'Promedio de 15 °C' },
      { name: 'Composición', value: 'Rocosa con abundante agua y atmósfera rica en nitrógeno y oxígeno' },
      { name: 'Tipo de planeta', value: 'Rocoso (terrestre)' }
    ];
  }
  
  const mainCharacteristics = getMainCharacteristics();
  
  function toggleExtraInfo() {
    showExtraInfo.value = !showExtraInfo.value;
  }
  
  function funFact() {
    const facts = [
      "La Tierra es el único planeta conocido que alberga vida.",
      "El 71% de la superficie terrestre está cubierta por agua.",
      "La Tierra tiene un solo satélite natural: la Luna.",
      "Un día en la Tierra dura 24 horas."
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