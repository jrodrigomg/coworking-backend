// Devuelve el rango semanal (lunes → domingo) de una fecha dada
export function getWeekRange(dateStr: string) {
  const date = new Date(dateStr);

  const day = date.getDay(); // domingo = 0
  const diffToMonday = day === 0 ? -6 : 1 - day;

  const start = new Date(date);
  start.setDate(date.getDate() + diffToMonday);

  const end = new Date(start);
  end.setDate(start.getDate() + 6);

  const toISO = (d: Date) => d.toISOString().split("T")[0];

  return {
    start: toISO(start),
    end: toISO(end),
  };
}
