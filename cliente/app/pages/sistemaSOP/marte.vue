<template>
    <v-container>
      <v-card>
        <v-img
          src="https://th.bing.com/th/id/R.e472bcaf9c0c6d80856862bed075288b?rik=%2bHd0MTROEBI7Rw&riu=http%3a%2f%2fmisistemasolar.com%2fwp-content%2fuploads%2f2017%2f09%2fplaneta-marte-o-planeta-rojo.jpg&ehk=izhorSqkPui%2bV8tyHxRSJyjuT2fQchTHjGjjhwxeFpI%3d&risl=&pid=ImgRaw&r=0"
          height="300px"
          alt="Imagen de Marte"
        ></v-img>
  
        <v-card-title class="text-h4">Marte</v-card-title>
  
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
      { name: 'Diámetro', value: '6,779 km' },
      { name: 'Masa', value: '6.39 × 10^23 kg' },
      { name: 'Temperatura', value: 'Promedio de -63 °C' },
      { name: 'Composición', value: 'Rocas y polvo con óxidos de hierro (le dan su color rojo)' },
      { name: 'Tipo de planeta', value: 'Rocoso (terrestre)' }
    ];
  }
  
  const mainCharacteristics = getMainCharacteristics();
  
  function toggleExtraInfo() {
    showExtraInfo.value = !showExtraInfo.value;
  }
  
  function funFact() {
    const facts = [
      "Marte es conocido como el planeta rojo debido al óxido de hierro en su superficie.",
      "Tiene el volcán más grande del sistema solar: el Monte Olimpo.",
      "Un día en Marte dura aproximadamente 24 horas y 37 minutos.",
      "Marte tiene dos pequeñas lunas llamadas Fobos y Deimos."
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