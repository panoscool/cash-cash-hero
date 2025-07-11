export function capitalizeFirstLetter(str: string) {
  if (!str) return undefined;

  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function getInitials(name?: string) {
  if (!name) return undefined;

  const [firstName, lastName] = name.split(" ");

  if (!lastName) return firstName?.[0]?.toUpperCase();

  return `${firstName?.[0]}${lastName?.[0]}`.toUpperCase();
}
