<template>
  <v-container>

    <!-- Alerta de error global del store -->
    <v-alert
      v-if="store.error"
      type="error"
      closable
      class="mb-4"
      @click:close="store.limpiarError()"
    >
      {{ store.error }}
    </v-alert>

    <!-- Skeleton mientras carga -->
    <v-card v-if="store.cargando">
      <v-skeleton-loader type="image, article" />
    </v-card>

    <v-card v-else-if="planeta">
      <v-img
        src="https://tse3.mm.bing.net/th/id/OIP.SLVK5_TDBx7hq8-3iPhihwHaFL?rs=1&pid=ImgDetMain&o=7&rm=3"
        height="300px"
        alt="Imagen de Júpiter"
      ></v-img>

      <v-card-title class="text-h4">{{ planeta.nombre }}</v-card-title>

      <v-card-text>

        <!-- CARACTERÍSTICAS PRINCIPALES -->
        <p class="text-h6">Características Principales:</p>
        <ul>
          <li v-for="characteristic in mainCharacteristics" :key="characteristic.name">
            <strong>{{ characteristic.name }}:</strong> {{ characteristic.value }}
          </li>
        </ul>

        <!-- TOGGLE DATOS CURIOSOS -->
        <v-btn @click="toggleExtraInfo" class="mt-4">
          {{ showExtraInfo ? 'Ocultar' : 'Mostrar' }} más información
        </v-btn>

        <div v-if="showExtraInfo" class="mt-4">
          <p class="text-h6">Datos Curiosos:</p>
          <p>{{ funFact() }}</p>
        </div>

        <v-divider class="my-6" />

        <!-- ⭐ NIVEL DE EXPLORACIÓN -->
        <div class="mb-6">
          <p class="text-h6 mb-1">
            🚀 Nivel de Exploración:
            <v-chip :color="colorNivel" class="ml-2">{{ etiquetaNivel }}</v-chip>
          </p>

          <v-slider
            v-model="nivelExploracion"
            :min="0"
            :max="100"
            :step="1"
            thumb-label
            color="orange"
            track-color="grey-lighten-2"
            @update:modelValue="marcarCambio"
          >
            <template #prepend>
              <span class="text-caption">0%</span>
            </template>
            <template #append>
              <span class="text-caption">100%</span>
            </template>
          </v-slider>

          <v-progress-linear
            :model-value="nivelExploracion"
            :color="colorNivel"
            height="10"
            rounded
            class="mt-1"
          />
        </div>

        <!-- 📝 NOTAS PERSONALES -->
        <div class="mb-4">
          <p class="text-h6 mb-2">📝 Notas Personales:</p>
          <v-textarea
            v-model="notasPersonales"
            placeholder="Escribe tus observaciones sobre este cuerpo celeste..."
            rows="4"
            variant="outlined"
            counter
            maxlength="500"
            @input="marcarCambio"
          />
        </div>

        <!-- BOTÓN GUARDAR -->
        <div class="d-flex align-center gap-3">
          <v-btn
            color="primary"
            :loading="store.guardando"
            :disabled="!hayCambios"
            prepend-icon="mdi-content-save"
            @click="guardarCambios"
          >
            Guardar cambios
          </v-btn>

          <v-fade-transition>
            <v-chip
              v-if="guardadoExitoso"
              color="success"
              prepend-icon="mdi-check-circle"
            >
              ¡Guardado!
            </v-chip>
          </v-fade-transition>
        </div>

      </v-card-text>
    </v-card>

  </v-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useSistemaSolarStore } from '@/stores/sistemaSolar'

// ─── Store ────────────────────────────────────────────────
const store = useSistemaSolarStore()

// ID del planeta — cambia este valor en cada página
// 1=Sol | 2=Mercurio | 3=Venus | 4=Tierra | 5=Marte
// 6=Júpiter | 7=Saturno | 8=Urano | 9=Neptuno
const PLANETA_ID = 6

// ─── Estado local ─────────────────────────────────────────
const showExtraInfo    = ref(false)
const nivelExploracion = ref(0)
const notasPersonales  = ref('')
const guardadoExitoso  = ref(false)
const hayCambios       = ref(false)

// ─── Datos del planeta desde el store ────────────────────
// USA getCuerpoPorId (nombre correcto del getter en el store final)
const planeta = computed(() => store.getCuerpoPorId(PLANETA_ID))

const mainCharacteristics = computed(() => {
  if (!planeta.value) return []
  const p = planeta.value
  return [
    { name: 'Diámetro',      value: `${p.diametro_km.toLocaleString()} km` },
    { name: 'Masa',          value: `${p.masa_kg} kg` },
    { name: 'Temperatura',   value: `${p.temperatura_media_C ?? p.temperatura_superficie_K ?? '—'} °C` },
    { name: 'Composición',   value: p.composicion_atmosfera
        ? Object.entries(p.composicion_atmosfera).map(([k, v]) => `${k}: ${v}%`).join(', ')
        : 'Sin atmósfera' },
    { name: 'Tipo',          value: p.clasificacion },
    { name: 'Lunas',         value: p.numero_lunas ?? '—' },
    { name: 'Distancia Sol', value: p.distancia_sol_ua ? `${p.distancia_sol_ua} UA` : '—' },
  ]
})

// ─── Nivel de exploración: color y etiqueta ──────────────
const colorNivel = computed(() => {
  if (nivelExploracion.value === 0)  return 'grey'
  if (nivelExploracion.value < 25)   return 'blue-grey'
  if (nivelExploracion.value < 50)   return 'blue'
  if (nivelExploracion.value < 75)   return 'orange'
  return 'green'
})

const etiquetaNivel = computed(() => {
  if (nivelExploracion.value === 0)  return 'Sin explorar'
  if (nivelExploracion.value < 25)   return 'Observado'
  if (nivelExploracion.value < 50)   return 'En estudio'
  if (nivelExploracion.value < 75)   return 'Explorado'
  if (nivelExploracion.value < 100)  return 'Bien explorado'
  return '¡Exploración completa!'
})

// ─── Ciclo de vida ────────────────────────────────────────
onMounted(async () => {
  // Carga el JSON si el store aún no lo tiene
  if (!store.cargado) await store.cargarDatos()

  // Inicializa los campos reactivos con los valores del backend
  nivelExploracion.value = planeta.value?.nivel_exploracion ?? 0
  notasPersonales.value  = planeta.value?.notas_personales  ?? ''
})

// ─── Métodos ──────────────────────────────────────────────
function toggleExtraInfo() {
  showExtraInfo.value = !showExtraInfo.value
}

function marcarCambio() {
  hayCambios.value      = true
  guardadoExitoso.value = false
}

async function guardarCambios() {
  try {
    // Usa la action del store (ya maneja store.guardando internamente)
    await store.actualizarCamposInteractivos(PLANETA_ID, {
      nivel_exploracion: nivelExploracion.value,
      notas_personales:  notasPersonales.value,
    })
    hayCambios.value      = false
    guardadoExitoso.value = true
    setTimeout(() => { guardadoExitoso.value = false }, 3000)
  } catch (error) {
    // El error ya queda en store.error y se muestra en la v-alert
    console.error('[Jupiter.vue] guardarCambios:', error)
  }
}

function funFact() {
  const facts = planeta.value?.curiosidades ?? []
  return facts[Math.floor(Math.random() * facts.length)]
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