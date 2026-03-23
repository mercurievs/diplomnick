from rest_framework import generics, permissions

from .models import Review
from .serializers import ReviewCreateSerializer, ReviewReadSerializer


class ReviewListCreateView(generics.ListCreateAPIView):
	queryset = Review.objects.select_related('user', 'restaurant').all()

	def get_serializer_class(self):
		if self.request.method == 'POST':
			return ReviewCreateSerializer
		return ReviewReadSerializer

	def get_permissions(self):
		if self.request.method == 'POST':
			return [permissions.IsAuthenticated()]
		return [permissions.AllowAny()]

	def get_queryset(self):
		queryset = super().get_queryset()
		restaurant_id = self.request.query_params.get('restaurant')
		if restaurant_id:
			queryset = queryset.filter(restaurant_id=restaurant_id)
		return queryset
