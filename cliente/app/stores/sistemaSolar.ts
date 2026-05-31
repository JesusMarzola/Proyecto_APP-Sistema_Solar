// stores/sistemaSolar.ts
import { defineStore } from 'pinia'

// ─────────────────────────────────────────────────────────────
// TIPOS
// ─────────────────────────────────────────────────────────────

export interface Luna {
  nombre: string
  diametro_km: number
  distancia_planeta_km?: number
  periodo_orbital_dias?: number
  periodo_orbital_horas?: number
  orbita_retrograda?: boolean
  temperatura_C?: number
  tiene_atmosfera?: boolean
  tiene_oceano_subsuperficial?: boolean
}

export interface ComposicionAtmosfera {
  hidrogeno_porcentaje?: number
  helio_porcentaje?: number
  metano_porcentaje?: number
  CO2_porcentaje?: number
  N2_porcentaje?: number
  O2_porcentaje?: number
  Ar_porcentaje?: number
}

export interface Anillos {
  numero_anillos_principales: number
  diametro_anillos_km: number
  grosor_anillos_km: number
  composicion: string
}

export interface CuerpoCeleste {
  id: number
  nombre: string
  tipo: 'estrella' | 'planeta'
  clasificacion: string
  posicion_en_sistema: number
  diametro_km: number
  masa_kg: number
  gravedad_m_s2: number
  color_predominante?: string
  curiosidades: string[]

  // Campos interactivos
  nivel_exploracion: number
  notas_personales: string

  // Estrella
  temperatura_superficie_K?: number
  temperatura_nucleo_K?: number
  edad_anos?: number
  luminosidad_W?: number
  rotacion_dias?: number
  planetas_orbitando?: number
  distancia_centro_galaxia_años_luz?: number
  composicion?: { hidrogeno_porcentaje: number; helio_porcentaje: number; otros_porcentaje: number }

  // Planeta
  distancia_sol_km?: number
  distancia_sol_ua?: number
  periodo_orbital_dias?: number
  periodo_orbital_anos?: number
  periodo_rotacion_dias?: number
  periodo_rotacion_horas?: number
  temperatura_media_C?: number
  temperatura_max_C?: number
  temperatura_min_C?: number
  temperatura_superficie_C?: number
  temperatura_nucleo_C?: number
  tiene_atmosfera?: boolean
  tiene_anillos?: boolean
  tiene_vida_conocida?: boolean
  rotacion_retrograda?: boolean
  composicion_atmosfera?: ComposicionAtmosfera
  presion_atmosferica_atm?: number
  numero_lunas?: number
  lunas?: Luna[]
  lunas_principales?: Luna[]
  anillos?: Anillos
  numero_anillos?: number
  velocidad_orbital_km_s?: number
  excentricidad_orbital?: number
  inclinacion_axial_grados?: number
  porcentaje_agua_superficie?: number
  densidad_g_cm3?: number
  gran_mancha_roja?: boolean
  gran_mancha_oscura?: boolean
  vientos_maximos_km_h?: number
  volcan_mas_alto?: string
  canon_mas_largo?: string
  composicion_superficie?: string
}

export interface SistemaSolar {
  nombre: string
  edad_anos: number
  diametro_años_luz: number
  descripcion: string
  cuerpos_celestes: CuerpoCeleste[]
  otros_objetos: Record<string, unknown>
  metadata: Record<string, unknown>
}

export interface CamposInteractivos {
  nivel_exploracion?: number
  notas_personales?: string
}

interface SistemaSolarState {
  datos: SistemaSolar | null
  cargado: boolean
  cargando: boolean
  guardando: boolean
  error: string | null
  ultimoGuardado: number | null
}

// ─────────────────────────────────────────────────────────────
// CONSTANTE BASE URL
// ─────────────────────────────────────────────────────────────
const API_BASE = '/api/sistema_solar'

// ─────────────────────────────────────────────────────────────
// STORE
// ─────────────────────────────────────────────────────────────
export const useSistemaSolarStore = defineStore('sistemaSolar', {

  // ── STATE ──────────────────────────────────────────────────
  state: (): SistemaSolarState => ({
    /** Datos completos del sistema solar cargados desde el backend */
    datos: null,

    /** true cuando los datos ya fueron cargados al menos una vez */
    cargado: false,

    /** true mientras se está realizando la petición inicial */
    cargando: false,

    /** true mientras se está guardando un PATCH */
    guardando: false,

    /** Mensaje de error global (null si no hay error) */
    error: null,

    /** ID del último cuerpo celeste que se guardó exitosamente */
    ultimoGuardado: null,
  }),

  // ── GETTERS ────────────────────────────────────────────────
  getters: {

    /**
     * Devuelve un cuerpo celeste por su ID
     * Uso: store.getCuerpoPorId(6)  → objeto Júpiter
     */
    getCuerpoPorId: (state: SistemaSolarState) => (id: number): CuerpoCeleste | null => {
      return state.datos?.cuerpos_celestes?.find((c) => c.id === id) ?? null
    },

    /**
     * Devuelve todos los cuerpos celestes
     * Uso: store.cuerposCelestes
     */
    cuerposCelestes: (state: SistemaSolarState): CuerpoCeleste[] => {
      return state.datos?.cuerpos_celestes ?? []
    },

    /**
     * Devuelve solo los planetas (excluye la estrella)
     * Uso: store.soloPlanetas
     */
    soloPlanetas: (state: SistemaSolarState): CuerpoCeleste[] => {
      return state.datos?.cuerpos_celestes?.filter((c) => c.tipo === 'planeta') ?? []
    },

    /**
     * Devuelve el Sol específicamente
     * Uso: store.sol
     */
    sol: (state: SistemaSolarState): CuerpoCeleste | null => {
      return state.datos?.cuerpos_celestes?.find((c) => c.tipo === 'estrella') ?? null
    },

    /**
     * Metadatos del sistema solar (nombre, descripcion, edad, etc.)
     * Uso: store.infoGeneral
     */
    infoGeneral: (state: SistemaSolarState): Omit<SistemaSolar, 'cuerpos_celestes' | 'otros_objetos'> | null => {
      if (!state.datos) return null
      const { cuerpos_celestes, otros_objetos, ...info } = state.datos
      return info
    },

    /**
     * Devuelve los cuerpos celestes ordenados por posición en el sistema
     * Uso: store.cuerposOrdenados
     */
    cuerposOrdenados: (state: SistemaSolarState): CuerpoCeleste[] => {
      return [...(state.datos?.cuerpos_celestes ?? [])]
        .sort((a, b) => a.posicion_en_sistema - b.posicion_en_sistema)
    },

    /**
     * Devuelve los cuerpos celestes que tienen notas personales escritas
     * Uso: store.cuerposConNotas
     */
    cuerposConNotas: (state: SistemaSolarState): CuerpoCeleste[] => {
      return state.datos?.cuerpos_celestes?.filter((c) => c.notas_personales?.trim()) ?? []
    },

    /**
     * Devuelve los cuerpos celestes con nivel de exploración > 0
     * Uso: store.cuerposExplorados
     */
    cuerposExplorados: (state: SistemaSolarState): CuerpoCeleste[] => {
      return state.datos?.cuerpos_celestes?.filter((c) => c.nivel_exploracion > 0) ?? []
    },

    /**
     * Nivel de exploración promedio de todos los cuerpos celestes
     * Uso: store.promedioExploracion
     */
    promedioExploracion: (state: SistemaSolarState): number => {
      const cuerpos = state.datos?.cuerpos_celestes ?? []
      if (!cuerpos.length) return 0
      const suma = cuerpos.reduce((acc, c) => acc + (c.nivel_exploracion ?? 0), 0)
      return Math.round(suma / cuerpos.length)
    },
  },

  // ── ACTIONS ────────────────────────────────────────────────
  actions: {

    /**
     * Carga el JSON completo desde el backend.
     * Si los datos ya están cargados no hace una nueva petición
     * a menos que se pase force = true.
     *
     * Uso:
     *   await store.cargarDatos()
     *   await store.cargarDatos(true)  // fuerza recarga
     */
    async cargarDatos(force: boolean = false): Promise<void> {
      if (this.cargado && !force) return

      this.cargando = true
      this.error    = null

      try {
        const response = await fetch(API_BASE)
        if (!response.ok) throw new Error(`Error HTTP ${response.status}`)
        this.datos   = await response.json() as SistemaSolar
        this.cargado = true
      } catch (err) {
        this.error = `No se pudo cargar el sistema solar: ${(err as Error).message}`
        console.error('[Store] cargarDatos:', err)
      } finally {
        this.cargando = false
      }
    },

    /**
     * Recarga los datos de un cuerpo celeste específico desde el backend
     * y actualiza solo ese objeto en el estado local.
     *
     * Uso: await store.recargarCuerpo(6)
     */
    async recargarCuerpo(id: number): Promise<void> {
      this.error = null
      try {
        const response = await fetch(`${API_BASE}?id=${id}`)
        if (!response.ok) throw new Error(`Error HTTP ${response.status}`)
        const cuerpoActualizado = await response.json() as CuerpoCeleste

        const index = this.datos?.cuerpos_celestes?.findIndex((c) => c.id === id)
        if (index !== undefined && index !== -1 && this.datos) {
          this.datos.cuerpos_celestes[index] = cuerpoActualizado
        }
      } catch (err) {
        this.error = `No se pudo recargar el cuerpo celeste: ${(err as Error).message}`
        console.error('[Store] recargarCuerpo:', err)
      }
    },

    /**
     * Guarda nivel_exploracion y/o notas_personales en el backend
     * y actualiza el estado local sin recargar todo el JSON.
     *
     * Uso:
     *   await store.actualizarCamposInteractivos(6, {
     *     nivel_exploracion: 75,
     *     notas_personales: 'Gran Mancha Roja observada'
     *   })
     */
    
    async actualizarCamposInteractivos(id: number, campos: CamposInteractivos): Promise<CuerpoCeleste> {
      this.guardando = true
      this.error     = null

      // Validaciones
      if (campos.nivel_exploracion !== undefined) {
        const nivel = Number(campos.nivel_exploracion)
        if (isNaN(nivel) || nivel < 0 || nivel > 100) {
          this.error = 'El nivel de exploración debe estar entre 0 y 100'
          this.guardando = false
          throw new Error(this.error)
        }
        campos.nivel_exploracion = nivel
      }

      if (campos.notas_personales !== undefined && typeof campos.notas_personales !== 'string') {
        this.error = 'Las notas personales deben ser texto'
        this.guardando = false
        throw new Error(this.error)
      }

      try {
        const response = await fetch(API_BASE, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, ...campos }),
        })

        if (!response.ok) throw new Error(`Error HTTP ${response.status}`)

        const resultado = await response.json() as CuerpoCeleste

        // Actualiza el estado local sin recargar todo
        const cuerpo = this.getCuerpoPorId(id)
        if (cuerpo) {
          Object.assign(cuerpo, campos)
        }

        this.ultimoGuardado = id
        return resultado

      } catch (err) {
        this.error = `No se pudieron guardar los cambios: ${(err as Error).message}`
        console.error('[Store] actualizarCamposInteractivos:', err)
        throw err
      } finally {
        this.guardando = false
      }
    },

    /**
     * Limpia el mensaje de error global.
     * Uso: store.limpiarError()
     */
    limpiarError(): void {
      this.error = null
    },

    /**
     * Resetea nivel_exploracion y notas_personales a sus valores
     * por defecto tanto en el estado local como en el backend.
     *
     * Uso: await store.resetearInteractivos(6)
     */
    async resetearInteractivos(id: number): Promise<void> {
      await this.actualizarCamposInteractivos(id, {
        nivel_exploracion: 0,
        notas_personales: '',
      })
    },
  },
})