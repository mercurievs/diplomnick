from django.conf import settings
from django.db import models


class AnalyticsEvent(models.Model):
    EVENT_TYPES = (
        ('search', 'Search'),
        ('open_map', 'Open Map'),
        ('open_restaurant', 'Open Restaurant'),
        ('apply_filters', 'Apply Filters'),
        ('add_favorite', 'Add Favorite'),
        ('compare_restaurants', 'Compare Restaurants'),
        ('geo_search', 'Geo Search'),
    )

    event_type = models.CharField(max_length=40, choices=EVENT_TYPES)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        related_name='analytics_events',
        null=True,
        blank=True,
    )
    restaurant_slug = models.CharField(max_length=255, blank=True)
    payload = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self) -> str:
        return f'{self.event_type} ({self.created_at})'
