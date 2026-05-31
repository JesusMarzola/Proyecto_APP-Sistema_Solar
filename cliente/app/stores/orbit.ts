
import { defineStore } from 'pinia';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import type { DocumentData, Firestore } from 'firebase/firestore';


// --- Función Debounce para optimizar escrituras ---
function debounce<T extends (...args: any[]) => void>(func: T, delay: number) {
  let timeoutId: ReturnType<typeof setTimeout> | null;
  return (...args: Parameters<T>) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
}

// --- Store de Pinia ---
export const useOrbitStore = defineStore('orbit', {
  state: () => ({
    orbitSpeed: 1, // Velocidad de la órbita (1 = normal)
    selectedPlanet: 'Tierra', // Planeta seleccionado por defecto
    isPlaying: true, // Estado de la simulación
    loading: true, // Para controlar el estado de carga
  }),

  actions: {
    // --- Guarda el estado actual en Firestore ---
    saveState(db: Firestore) {
      const stateToSave = {
        orbitSpeed: this.orbitSpeed,
        selectedPlanet: this.selectedPlanet,
        isPlaying: this.isPlaying,
      };
      // Guarda en la colección 'simulation', documento 'main'
      setDoc(doc(db, 'simulation', 'main'), stateToSave);
    },

    // --- Escucha cambios en tiempo real desde Firestore ---
    syncState(db: Firestore) {
      this.loading = true;
      const docRef = doc(db, 'simulation', 'main');

      onSnapshot(docRef, (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data() as DocumentData;
          // Actualiza el store sin volver a guardar para evitar bucles
          this.orbitSpeed = data.orbitSpeed;
          this.selectedPlanet = data.selectedPlanet;
          this.isPlaying = data.isPlaying;
        } else {
          console.log("No se encontró el documento de simulación. Creando uno nuevo.");
          this.saveState(db); // Si no existe, crea el documento inicial
        }
        this.loading = false;
      });
    },
  },
});

// --- Debounced save action ---
export const useDebouncedSave = (store: any, db: Firestore) => {
  return debounce(() => {
    store.saveState(db);
  }, 500); // Espera 500ms antes de guardar
};
