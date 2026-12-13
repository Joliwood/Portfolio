export function dateCalculator(
  dateStartMonth: number,
  dateStartYear: number,
  dateEndMonth: number | string,
  dateEndYear: number | string,
  currentDate = new Date(),
) {
  const isOngoing = dateEndMonth === "now" || dateEndYear === "now";
  const endYear = isOngoing ? currentDate.getFullYear() : Number(dateEndYear);
  const endMonth = isOngoing ? currentDate.getMonth() + 1 : Number(dateEndMonth);

  // Count the current calendar month for an ongoing experience.
  const totalMonths = Math.max(
    0,
    (endYear - dateStartYear) * 12 + endMonth - dateStartMonth + Number(isOngoing),
  );
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years === 0) {
    return `${months} mois`;
  }

  const yearLabel = years === 1 ? "an" : "ans";
  return months === 0 ? `${years} ${yearLabel}` : `${years} ${yearLabel} ${months} mois`;
}
