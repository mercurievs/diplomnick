from rest_framework.permissions import BasePermission


class IsAdminRoleOrReadOnly(BasePermission):
    def has_permission(self, request, view):
        if request.method in ('GET', 'HEAD', 'OPTIONS'):
            return True

        user = request.user
        return bool(user and user.is_authenticated and (user.is_staff or user.role == 'admin'))
