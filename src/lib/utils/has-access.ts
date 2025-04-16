export function hasAccess(userId: string, entityUserId: string) {
  return userId === entityUserId;
}
