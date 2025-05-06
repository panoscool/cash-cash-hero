export function capitalizeFirstLetter(string: string) {
  return string?.charAt(0).toUpperCase() + string?.slice(1);
}

export function getInitials(name?: string) {
  if (!name) return undefined;

  const [firstName, lastName] = name.split(" ");

  if (!lastName) return firstName?.[0]?.toUpperCase();

  return `${firstName?.[0]}${lastName?.[0]}`.toUpperCase();
}
