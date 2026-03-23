from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import filters, viewsets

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
