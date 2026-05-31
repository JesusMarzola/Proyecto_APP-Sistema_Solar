
import { readBody } from 'h3';

const API_URL = "https://4000-firebase-app-sistemasolar-1775510540208.cluster-57i2ylwve5fskth4xb2kui2ow2.cloudworkstations.dev/cuerpos_celestes";

export default defineEventHandler(async (event) => {
  const { id, ...updates } = await readBody(event);

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Falta el ID del cuerpo celeste',
    });
  }

  try {
    const response = await $fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      body: updates,
    });
    return { success: true, data: response };
  } catch (error) {
    console.error(`Error en API PATCH /api/sistema_solar:`, error);
    throw createError({
      statusCode: 500,
      statusMessage: 'Error al actualizar el cuerpo celeste en el backend',
    });
  }
});
