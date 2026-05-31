<template>
    <v-container>
      <v-card>
        <v-img
          src="https://www.lifeder.com/wp-content/uploads/2020/02/ilustracion-de-Neptuno.jpg"
          height="300px"
          alt="Imagen de Neptuno"
        ></v-img>
  
        <v-card-title class="text-h4">Neptuno</v-card-title>
  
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
      { name: 'Diámetro', value: '49,244 km' },
      { name: 'Masa', value: '1.024 × 10^26 kg' },
      { name: 'Temperatura', value: 'Aproximadamente -214 °C' },
      { name: 'Composición', value: 'Hidrógeno, helio y metano (le da su color azul)' },
      { name: 'Tipo de planeta', value: 'Gigante helado' }
    ];
  }
  
  const mainCharacteristics = getMainCharacteristics();
  
  function toggleExtraInfo() {
    showExtraInfo.value = !showExtraInfo.value;
  }
  
  function funFact() {
    const facts = [
      "Neptuno es el planeta más lejano del Sol en el sistema solar.",
      "Tiene los vientos más rápidos del sistema solar, que pueden superar los 2,000 km/h.",
      "Fue el primer planeta descubierto mediante cálculos matemáticos antes de ser observado.",
      "Neptuno tiene 14 lunas conocidas, siendo Tritón la más grande."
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