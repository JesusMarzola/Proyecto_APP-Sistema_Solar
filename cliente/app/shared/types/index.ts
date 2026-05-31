export interface Cuerpos_celestes {
    id: string,
    nombre: string,
    tipo: string,
    clasificacion: string,
    posicion_en_sistema: string,
    diametro_km: string,
    masa_kg: string,
    temperatura_superficie_K: string,
    temperatura_nucleo_K: string,
    edad_anos: string,
    composicion: Composicion,
    luminosidad_W: string,
    rotacion_dias: string,
    gravedad_m_s2: string,
    color: string,
    distancia_centro_galaxia_años_luz: string,
    planetas_orbitando: string,
    curiosidades: string

}

export interface Composicion {
    hidrogeno_porcentaje: string,
    helio_porcentaje: string,
    otros_porcentaje: string
}