from django_filters.rest_framework import DjangoFilterBackend
from django.db.models import F
from rest_framework import filters, viewsets
from rest_framework.response import Response
from math import asin, cos, radians, sin, sqrt

from .filters import RestaurantFilter
from .models import Restaurant
from .permissions import IsAdminRoleOrReadOnly
from .serializers import (
	RestaurantDetailSerializer,
	RestaurantListSerializer,
	RestaurantWriteSerializer,
)


class RestaurantViewSet(viewsets.ModelViewSet):
	queryset = Restaurant.objects.all()
	lookup_field = 'slug'
	permission_classes = [IsAdminRoleOrReadOnly]
	filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
	filterset_class = RestaurantFilter
	search_fields = ['name', 'cuisine_type', 'address']
	ordering_fields = ['rating', 'popularity', 'created_at']
	ordering = ['-popularity']

	def get_serializer_class(self):
		if self.action in ('create', 'update', 'partial_update'):
			return RestaurantWriteSerializer
		if self.action == 'retrieve':
			return RestaurantDetailSerializer
		return RestaurantListSerializer

	def retrieve(self, request, *args, **kwargs):
		instance = self.get_object()
		Restaurant.objects.filter(pk=instance.pk).update(view_count=F('view_count') + 1)
		instance.refresh_from_db(fields=['view_count'])
		serializer = self.get_serializer(instance)
		return Response(serializer.data)

	def list(self, request, *args, **kwargs):
		ordering = request.query_params.get('ordering')
		lat_raw = request.query_params.get('lat')
		lng_raw = request.query_params.get('lng')

		if ordering not in ('distance', '-distance') or not lat_raw or not lng_raw:
			return super().list(request, *args, **kwargs)

		try:
			lat = float(lat_raw)
			lng = float(lng_raw)
		except (TypeError, ValueError):
			return super().list(request, *args, **kwargs)

		queryset = list(self.filter_queryset(self.get_queryset()))
		radius_raw = request.query_params.get('radius_km')
		radius_km = None
		if radius_raw:
			try:
				radius_km = max(float(radius_raw), 0)
			except (TypeError, ValueError):
				radius_km = None

		for restaurant in queryset:
			restaurant.distance_km = self._distance_km(lat, lng, float(restaurant.latitude), float(restaurant.longitude))

		if radius_km is not None:
			queryset = [restaurant for restaurant in queryset if restaurant.distance_km <= radius_km]

		reverse = ordering.startswith('-')
		queryset.sort(key=lambda item: item.distance_km, reverse=reverse)

		page = self.paginate_queryset(queryset)
		if page is not None:
			serializer = self.get_serializer(page, many=True)
			return self.get_paginated_response(serializer.data)

		serializer = self.get_serializer(queryset, many=True)
		return Response(serializer.data)

	@staticmethod
	def _distance_km(lat1: float, lng1: float, lat2: float, lng2: float) -> float:
		radius = 6371.0
		d_lat = radians(lat2 - lat1)
		d_lng = radians(lng2 - lng1)
		a = sin(d_lat / 2) ** 2 + cos(radians(lat1)) * cos(radians(lat2)) * sin(d_lng / 2) ** 2
		return 2 * radius * asin(sqrt(a))
