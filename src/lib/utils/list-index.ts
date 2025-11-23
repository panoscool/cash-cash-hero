export function generateListIndex(text: string): string {
  const words = text.split(/\s+/);

  const initials = words
    .map((word) => {
      const match = word.match(/[A-Za-z]/);
      return match ? match[0].toUpperCase() : "";
    })
    .join("");

  return `${initials}${text.length}`;
}
