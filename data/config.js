/**
 * JTI - Jornadas Técnicas de Ingeniería
 *
 * @author Enrique Gómez Díaz
 * @date 29/11/2026
 * @brief Datos del evento que se repiten en la web. Para una nueva edición,
 *        se cambian aquí y se actualizan en todas las páginas.
 */

// ---------- Datos que cambian en cada edición ----------

// Días del evento en formato AAAA-MM-DD
const EVENT_DAYS = ["2026-12-10", "2026-12-11"];

export const EDITION = "VIII";
export const EDITION_ORDINAL = "octava";

// ---------- Datos fijos ----------

export const FIRST_YEAR = 2019;
export const EVENT_NAME = "Jornadas Técnicas de Ingeniería";
export const VENUE_NAME = "Escuela Superior de Ingeniería y Tecnología";
export const VENUE_SHORT_NAME = "ESIT";
export const UNIVERSITY_NAME = "Universidad de La Laguna";
export const CONTACT_EMAIL = "jtiesit@ull.edu.es";
export const VENUE_MAP_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.8843542963173!2d-16.324075784507027!3d28.483029197581732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc41cda3fa06883d%3A0x16fb5f572e86cb7f!2sEscuela%20Superior%20de%20Ingenier%C3%ADa%20y%20Tecnolog%C3%ADa!5e0!3m2!1ses!2ses!4v1644091084494!5m2!1ses!2ses";

// ---------- Menú de navegación ----------

export const MAIN_LINKS = [
  { title: "Stands", path: "/stands" },
  { title: "Actividades", path: "/actividades" },
  { title: "Sorteos", path: "/sorteos" },
];

// Enlaces agrupados en el desplegable "El evento"
export const EVENT_LINKS = [
  { title: "Nuestra mascota", path: "/mascota" },
  { title: "Organizadores", path: "/organizadores" },
  { title: "Patrocinadores", path: "/patrocinadores" },
  { title: "Info empresas", path: "/info-empresas" },
];

export const FAQ_LINK = { title: "FAQs", path: "/faqs" };

// ---------- Textos calculados a partir de las fechas (no editar) ----------

/**
 * @brief Obtiene las partes de una fecha escritas en español.
 * @param isoDate Fecha en formato AAAA-MM-DD
 * @return Día de la semana, número de día, mes y año
 */
const getDateParts = (isoDate) => {
  const date = new Date(`${isoDate}T12:00:00Z`);
  const format = (options) =>
    new Intl.DateTimeFormat("es-ES", { ...options, timeZone: "UTC" }).format(
      date,
    );

  return {
    weekday: format({ weekday: "long" }),
    day: date.getUTCDate(),
    month: format({ month: "long" }),
    year: date.getUTCFullYear(),
  };
};

/**
 * @brief Pone en mayúscula la primera letra de un texto.
 * @param text Texto a modificar
 * @return Texto con la primera letra en mayúscula
 */
const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

const [first, second] = EVENT_DAYS.map(getDateParts);

export const EVENT_YEAR = first.year;

// "10 y 11 de Diciembre"
export const EVENT_DATES = `${first.day} y ${second.day} de ${capitalize(first.month)}`;
// "10 y 11 de Diciembre de 2026"
export const EVENT_DATES_FULL = `${EVENT_DATES} de ${EVENT_YEAR}`;
// "10 y 11 de diciembre de 2026"
export const EVENT_DATES_TEXT = `${first.day} y ${second.day} de ${first.month} de ${EVENT_YEAR}`;
// "el jueves 10 y el viernes 11 de diciembre de 2026"
export const EVENT_DATES_WEEKDAYS = `el ${first.weekday} ${first.day} y el ${second.weekday} ${second.day} de ${first.month} de ${EVENT_YEAR}`;
// "10 de diciembre"
export const DAY_ONE_DATE = `${first.day} de ${first.month}`;
export const DAY_TWO_DATE = `${second.day} de ${second.month}`;
// "Jueves 10 de diciembre"
export const DAY_ONE_LABEL = `${capitalize(first.weekday)} ${DAY_ONE_DATE}`;
export const DAY_TWO_LABEL = `${capitalize(second.weekday)} ${DAY_TWO_DATE}`;
