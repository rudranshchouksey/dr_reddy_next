export function SortMonthNames(data: string[]): string[] {
  const monthNames: Record<string, number> = {
    january: 1,
    february: 2,
    march: 3,
    april: 4,
    may: 5,
    june: 6,
    july: 7,
    august: 8,
    september: 9,
    october: 10,
    november: 11,
    december: 12,
  };

  const temp = data.sort((a, b) => {
    return monthNames[a.toLowerCase()] - monthNames[b.toLowerCase()];
  });

  return temp;
}
