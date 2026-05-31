<template>
    <v-container>
      <v-card>
        <v-img
          src="https://cdn.pixabay.com/photo/2016/02/28/02/27/mercury-1226433_1280.jpg"
          height="300px"
          alt="Imagen de Mercurio"
        ></v-img>
  
        <v-card-title class="text-h4">Mercurio</v-card-title>
  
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
      { name: 'Diámetro', value: '4,880 km' },
      { name: 'Masa', value: '3.30 × 10^23 kg' },
      { name: 'Temperatura', value: 'Entre -180 °C y 430 °C (extremos)' },
      { name: 'Composición', value: 'Rocoso con gran núcleo de hierro' },
      { name: 'Tipo de planeta', value: 'Rocoso (terrestre)' }
    ];
  }
  
  const mainCharacteristics = getMainCharacteristics();
  
  function toggleExtraInfo() {
    showExtraInfo.value = !showExtraInfo.value;
  }
  
  function funFact() {
    const facts = [
      "Mercurio es el planeta más cercano al Sol.",
      "Un día en Mercurio (rotación) dura aproximadamente 59 días terrestres.",
      "Un año en Mercurio dura solo 88 días terrestres.",
      "Mercurio no tiene lunas ni anillos."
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