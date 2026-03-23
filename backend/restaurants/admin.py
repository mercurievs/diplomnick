from django.contrib import admin

from .models import Restaurant


@admin.register(Restaurant)
class RestaurantAdmin(admin.ModelAdmin):
	list_display = ('id', 'name', 'cuisine_type', 'rating', 'total_reviews', 'created_at')
	list_filter = ('cuisine_type', 'price_range')
	search_fields = ('name', 'address', 'cuisine_type')

# Register your models here.
