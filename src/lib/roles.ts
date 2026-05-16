import { AuthUser } from '@/lib/api';

export type StaffRole = 'moderator' | 'analyst' | 'admin' | 'super_admin';

export function isStaffRole(role?: string | null): role is StaffRole {
    return role === 'moderator' || role === 'analyst' || role === 'admin' || role === 'super_admin';
}

export function canAccessAdminPanel(user: AuthUser | null): boolean {
    return Boolean(user && isStaffRole(user.role));
}

export function canAccessModeration(user: AuthUser | null): boolean {
    return Boolean(user && (user.role === 'moderator' || user.role === 'admin' || user.role === 'super_admin'));
}

export function canAccessAnalytics(user: AuthUser | null): boolean {
    return Boolean(user && (user.role === 'analyst' || user.role === 'admin' || user.role === 'super_admin'));
}

export function canManageUsers(user: AuthUser | null): boolean {
    return Boolean(user && (user.role === 'admin' || user.role === 'super_admin'));
}
