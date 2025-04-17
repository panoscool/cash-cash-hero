export function capitalizeFirstLetter(string: string) {
  return string?.charAt(0).toUpperCase() + string?.slice(1);
}

export function getInitials(name?: string) {
  if (!name) return undefined;

  const [firstName, lastName] = name.split(" ");
  return `${firstName?.[0]}${lastName?.[0]}`;
}
