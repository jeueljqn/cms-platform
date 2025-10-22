export const permissions = {
  admin: ['*'],
  editor: ['content:*', 'media:*', 'comments:moderate'],
  author: ['content:create', 'content:edit:own', 'comments:create', 'media:upload'],
  viewer: ['content:read', 'comments:create'],
} as const;

export type Role = keyof typeof permissions;

export function can(role: Role | string | undefined, action: string, isOwner = false) {
  if (!role) return false;
  const allowed = (permissions as any)[role] || [];
  if (allowed.includes('*')) return true;
  if (isOwner && allowed.includes(`${action}:own`)) return true;
  if (allowed.includes(action)) return true;
  const group = action.split(':')[0];
  if (allowed.includes(`${group}:*`)) return true;
  return false;
}
