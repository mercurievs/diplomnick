from django.contrib import admin

from .models import AnalyticsEvent


@admin.register(AnalyticsEvent)
class AnalyticsEventAdmin(admin.ModelAdmin):
    list_display = ('id', 'event_type', 'user', 'restaurant_slug', 'created_at')
    list_filter = ('event_type', 'created_at')
    search_fields = ('restaurant_slug', 'user__username')
