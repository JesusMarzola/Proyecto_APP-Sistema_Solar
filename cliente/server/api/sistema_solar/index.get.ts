
import { getQuery, defineEventHandler, createError } from 'h3';
import { $fetch } from 'ofetch';

const API_URL = "https://4000-firebase-app-sistemasolar-1775510540208.cluster-57i2ylwve5fskth4xb2kui2ow2.cloudworkstations.dev/cuerpos_celestes";

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const id = query.id ? parseInt(query.id as string, 10) : null;

  try {
    if (id !== null) {
      const cuerpo = await $fetch(`${API_URL}/${id}`);
      return cuerpo;
    } else {
      const cuerposCelestes = await $fetch(API_URL);
      return cuerposCelestes;
    }
  } catch (error) {
    console.error(`Error en API GET /api/sistema_solar:`, error);
    throw createError({
      statusCode: 500,
      statusMessage: 'Error al contactar el servicio de backend',
    });
  }
});
