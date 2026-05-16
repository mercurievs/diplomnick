from rest_framework.permissions import BasePermission

from .models import User


ADMIN_PANEL_ROLES = (User.Role.ADMIN, User.Role.SUPER_ADMIN)
ANALYTICS_ROLES = (User.Role.ANALYST, User.Role.ADMIN, User.Role.SUPER_ADMIN)
MODERATION_ROLES = (User.Role.MODERATOR, User.Role.ADMIN, User.Role.SUPER_ADMIN)


def has_role_access(user, allowed_roles: tuple[str, ...]) -> bool:
    if not user or not user.is_authenticated:
        return False
    return bool(user.is_staff or user.is_superuser or user.role in allowed_roles)


class IsAdminPanelRole(BasePermission):
    def has_permission(self, request, view):
        return has_role_access(request.user, ADMIN_PANEL_ROLES)


class IsAnalyticsRole(BasePermission):
    def has_permission(self, request, view):
        return has_role_access(request.user, ANALYTICS_ROLES)


class IsModerationRole(BasePermission):
    def has_permission(self, request, view):
        return has_role_access(request.user, MODERATION_ROLES)
