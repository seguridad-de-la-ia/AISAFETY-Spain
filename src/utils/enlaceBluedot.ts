// Enlaces a bluedot.org con etiqueta de procedencia. La web de BlueDot copia utm_source y utm_campaign
// en su formulario de inscripción (campos «Source», «Campaign» y «UTM tags»; comprobado el 23-12-2026),
// así que BlueDot puede contar quién se apunta desde iaS. La etiqueta no lleva ningún dato personal.
// `campana` dice desde qué página se sale.
export const enlaceBluedot = (ruta: string, campana: string) =>
  `https://bluedot.org${ruta}?utm_source=aisafety.es&utm_medium=web&utm_campaign=${campana}`;
