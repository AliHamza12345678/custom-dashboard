import { useState, useEffect } from 'react';
import { cmsStore } from '../services/cmsStore';
import { PermissionResource, PermissionAction } from '../types';

export function useCMS() {
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsubscribe = cmsStore.subscribe(() => {
      setTick((t) => t + 1);
    });
    return () => unsubscribe();
  }, []);

  const currentUser = cmsStore.getCurrentUser();
  const roles = cmsStore.getRoles();
  const userRole = roles.find((r) => r.code === currentUser.roleCode) || roles[0];

  const hasPermission = (resource: PermissionResource, action: PermissionAction): boolean => {
    if (currentUser.roleCode === 'SUPER_ADMIN') return true;
    const perm = userRole.permissions.find((p) => p.resource === resource);
    if (!perm) return false;
    return perm.actions.includes(action) || perm.actions.includes('manage');
  };

  return {
    currentUser,
    userRole,
    hasPermission,
    roles,
    users: cmsStore.getUsers(),
    pages: cmsStore.getPages(),
    products: cmsStore.getProducts(),
    orders: cmsStore.getOrders(),
    blogPosts: cmsStore.getBlogPosts(),
    mediaItems: cmsStore.getMediaItems(),
    theme: cmsStore.getTheme(),
    settings: cmsStore.getSettings(),
    store: cmsStore,
  };
}
