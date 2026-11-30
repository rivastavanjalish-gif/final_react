export const dayString = (value: Date | string) =>
  new Date(value).toISOString().slice(0, 10);
export function minutesToClock(value: number) {
  return `${Math.floor(value / 60)
    .toString()
    .padStart(2, "0")}:${(value % 60).toString().padStart(2, "0")}`;
}
