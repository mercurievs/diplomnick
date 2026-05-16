from django.db.models import Q
from rest_framework import generics, permissions
from rest_framework.throttling import ScopedRateThrottle

from .models import Review
from .serializers import ReviewCreateSerializer, ReviewModerationSerializer, ReviewReadSerializer
from users.permissions import IsModerationRole, has_role_access
from users.models import User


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

	def get_throttles(self):
		if self.request.method == 'POST':
			throttle = ScopedRateThrottle()
			throttle.scope = 'review_create'
			return [throttle]
		return super().get_throttles()

	def get_queryset(self):
		queryset = super().get_queryset()
		restaurant_id = self.request.query_params.get('restaurant')
		if restaurant_id:
			queryset = queryset.filter(restaurant_id=restaurant_id)

		user = self.request.user
		if has_role_access(user, (User.Role.MODERATOR, User.Role.ADMIN, User.Role.SUPER_ADMIN)):
			status_filter = self.request.query_params.get('moderation_status')
			if status_filter:
				queryset = queryset.filter(moderation_status=status_filter)
			return queryset

		if user.is_authenticated:
			return queryset.filter(Q(moderation_status=Review.ModerationStatus.APPROVED) | Q(user=user))

		return queryset.filter(moderation_status=Review.ModerationStatus.APPROVED)


class ReviewModerationView(generics.UpdateAPIView):
	queryset = Review.objects.select_related('user', 'restaurant')
	serializer_class = ReviewModerationSerializer
	permission_classes = [IsModerationRole]
