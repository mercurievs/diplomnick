import django_filters

from .models import Restaurant


class RestaurantFilter(django_filters.FilterSet):
    min_rating = django_filters.NumberFilter(field_name='rating', lookup_expr='gte')

    class Meta:
        model = Restaurant
        fields = ['cuisine_type', 'price_range', 'min_rating']
