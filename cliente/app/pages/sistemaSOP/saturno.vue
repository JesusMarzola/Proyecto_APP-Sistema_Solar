<template>
    <v-container>
      <v-card>
        <v-img
          src="https://tse3.mm.bing.net/th/id/OIP.bB4Ii9y1o_xHTlzgnAfFewHaFL?rs=1&pid=ImgDetMain&o=7&rm=3"
          height="300px"
          alt="Imagen de Saturno"
        ></v-img>
  
        <v-card-title class="text-h4">Saturno</v-card-title>
  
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
      { name: 'Diámetro', value: '120,536 km' },
      { name: 'Masa', value: '5.683 × 10^26 kg' },
      { name: 'Temperatura', value: 'Aproximadamente -178 °C' },
      { name: 'Composición', value: 'Principalmente hidrógeno y helio' },
      { name: 'Tipo de planeta', value: 'Gigante gaseoso' }
    ];
  }
  
  const mainCharacteristics = getMainCharacteristics();
  
  function toggleExtraInfo() {
    showExtraInfo.value = !showExtraInfo.value;
  }
  
  function funFact() {
    const facts = [
      "Saturno es famoso por sus impresionantes anillos, formados por hielo y roca.",
      "Es el planeta menos denso del sistema solar; podría flotar en agua si existiera un océano lo suficientemente grande.",
      "Un día en Saturno dura aproximadamente 10.7 horas.",
      "Saturno tiene más de 140 lunas, siendo Titán la más grande."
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