
<template>
  <div class="solar-system-container">
    <div class="sun"></div>
    <div v-for="(planet, index) in planets" :key="planet.name" class="orbit">
      <div
        class="planet"
        :style="getPlanetStyle(planet, index)"
        :class="{ selected: planet.name === selectedPlanet }"
      ></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';

const props = defineProps({
  selectedPlanet: { type: String, default: 'Tierra' }
});

// Usar defineModel para la velocidad de la órbita
const orbitSpeed = defineModel({ type: Number, default: 1 });

const planets = ref([
  { name: 'Mercurio', radius: 50, speed: 0.04, angle: 0, color: '#A9A9A9' },
  { name: 'Venus', radius: 80, speed: 0.025, angle: 0, color: '#DAA520' },
  { name: 'Tierra', radius: 120, speed: 0.01, angle: 0, color: '#4682B4' },
]);

let animationFrameId;

function animate() {
  planets.value.forEach(planet => {
    planet.angle += planet.speed * orbitSpeed.value;
  });
  animationFrameId = requestAnimationFrame(animate);
}

function getPlanetStyle(planet, index) {
  const x = Math.cos(planet.angle) * planet.radius;
  const y = Math.sin(planet.angle) * planet.radius;
  return {
    '--planet-color': planet.color,
    transform: `translate(${x}px, ${y}px)`,
    // El tamaño del planeta puede ser dinámico si se desea
    width: '15px', 
    height: '15px',
  };
}

onMounted(() => {
  animate();
});

onUnmounted(() => {
  cancelAnimationFrame(animationFrameId);
});

// Observa cambios en orbitSpeed para pausar la animación si es 0
watch(orbitSpeed, (newSpeed) => {
  if (newSpeed === 0 && animationFrameId) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  } else if (newSpeed > 0 && !animationFrameId) {
    animate();
  }
});
</script>

<style scoped>
.solar-system-container {
  position: relative;
  width: 300px;
  height: 300px;
  margin: 50px auto;
  display: flex;
  justify-content: center;
  align-items: center;
}

.sun {
  width: 40px;
  height: 40px;
  background-color: #FFD700;
  border-radius: 50%;
  position: absolute;
  box-shadow: 0 0 20px #FFD700;
}

.orbit {
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.planet {
  position: absolute;
  width: 15px;
  height: 15px;
  background-color: var(--planet-color);
  border-radius: 50%;
  transition: transform 0.1s linear;
}

.planet.selected {
  box-shadow: 0 0 10px 3px yellow;
}
</style>
