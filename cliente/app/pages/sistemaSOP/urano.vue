<template>
    <v-container>
      <v-card>
        <v-img
          src="https://th.bing.com/th/id/R.9980e851987b43a66cffbe29890da83a?rik=jELXTJ58ckBhIA&riu=http%3a%2f%2fmisistemasolar.com%2fwp-content%2fuploads%2f2017%2f08%2fplaneta-urano-1-1024x576.jpg&ehk=Hcgc23DNTBAWwm4QcdALaEs1pQGmI9Y3M%2fTDdTGyozs%3d&risl=&pid=ImgRaw&r=0"
          height="300px"
          alt="Imagen de Urano"
        ></v-img>
  
        <v-card-title class="text-h4">Urano</v-card-title>
  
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
      { name: 'Diámetro', value: '50,724 km' },
      { name: 'Masa', value: '8.681 × 10^25 kg' },
      { name: 'Temperatura', value: 'Aproximadamente -224 °C (uno de los más fríos)' },
      { name: 'Composición', value: 'Hidrógeno, helio y metano (color azul verdoso)' },
      { name: 'Tipo de planeta', value: 'Gigante helado' }
    ];
  }
  
  const mainCharacteristics = getMainCharacteristics();
  
  function toggleExtraInfo() {
    showExtraInfo.value = !showExtraInfo.value;
  }
  
  function funFact() {
    const facts = [
      "Urano gira prácticamente de lado, con una inclinación de 98 grados.",
      "Un día en Urano dura aproximadamente 17 horas.",
      "Un año en Urano equivale a 84 años terrestres.",
      "Urano tiene 27 lunas conocidas, muchas con nombres de personajes de Shakespeare."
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