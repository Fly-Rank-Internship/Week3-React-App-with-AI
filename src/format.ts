export function formatMinutes(total: number): string {
  if (total < 60) {
    return `${total} min`;
  }

  const hours = Math.floor(total / 60);
  const minutes = total % 60;

  return minutes === 0 ? `${hours} h` : `${hours} h ${minutes} min`;
}
