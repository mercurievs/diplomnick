import django_filters
from django.db.models import F, Q
from django.utils import timezone

from .models import Restaurant


class RestaurantFilter(django_filters.FilterSet):
    min_rating = django_filters.NumberFilter(field_name='rating', lookup_expr='gte')
    open_now = django_filters.BooleanFilter(method='filter_open_now')

    def filter_open_now(self, queryset, name, value):
        if not value:
            return queryset

        current_time = timezone.localtime().time()

        return queryset.filter(
            (
                Q(opening_time__lte=F('closing_time'))
                & Q(opening_time__lte=current_time)
                & Q(closing_time__gte=current_time)
            )
            | (
                Q(opening_time__gt=F('closing_time'))
                & (Q(opening_time__lte=current_time) | Q(closing_time__gte=current_time))
            )
        )

    class Meta:
        model = Restaurant
        fields = ['cuisine_type', 'price_range', 'min_rating', 'open_now']
