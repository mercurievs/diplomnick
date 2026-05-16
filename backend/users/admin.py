from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

from .models import Favorite, User


@admin.register(User)
class UserAdmin(BaseUserAdmin):
	fieldsets = BaseUserAdmin.fieldsets + (
		('Additional', {'fields': ('role', 'position')}),
	)
	list_display = ('id', 'username', 'email', 'role', 'position', 'is_staff', 'is_superuser', 'is_active')
	list_filter = ('role', 'is_staff', 'is_superuser', 'is_active')


@admin.register(Favorite)
class FavoriteAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'restaurant', 'created_at')
    list_filter = ('created_at',)
    search_fields = ('user__username', 'restaurant__name')

# Register your models here.
