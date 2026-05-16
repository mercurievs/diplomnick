from django.contrib.auth import get_user_model
from django.shortcuts import get_object_or_404
from restaurants.models import Restaurant
from reviews.models import Review
from reviews.serializers import ReviewReadSerializer
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.views import TokenObtainPairView

from .models import Favorite
from .permissions import IsAdminPanelRole
from .serializers import (
	AdminUserCreateSerializer,
	AdminUserListSerializer,
	AdminUserUpdateSerializer,
	FavoriteSerializer,
	RegisterSerializer,
	UserSerializer,
)

User = get_user_model()


class RegisterView(generics.CreateAPIView):
	queryset = User.objects.all()
	serializer_class = RegisterSerializer
	permission_classes = [permissions.AllowAny]


class UserMeView(APIView):
	permission_classes = [permissions.IsAuthenticated]

	def get(self, request):
		serializer = UserSerializer(request.user)
		return Response(serializer.data)


class LoginSerializer(TokenObtainPairSerializer):
	@classmethod
	def get_token(cls, user):
		token = super().get_token(user)
		token['username'] = user.username
		token['role'] = user.role
		return token


class LoginView(TokenObtainPairView):
	serializer_class = LoginSerializer


class FavoriteListCreateView(generics.ListCreateAPIView):
	permission_classes = [permissions.IsAuthenticated]
	serializer_class = FavoriteSerializer

	def get_queryset(self):
		return Favorite.objects.select_related('restaurant').filter(user=self.request.user)

	def get_throttles(self):
		if self.request.method == 'POST':
			throttle = ScopedRateThrottle()
			throttle.scope = 'favorite_write'
			return [throttle]
		return super().get_throttles()


class FavoriteDestroyView(generics.DestroyAPIView):
	permission_classes = [permissions.IsAuthenticated]

	def get_object(self):
		slug = self.kwargs['slug']
		restaurant = get_object_or_404(Restaurant, slug=slug)
		return get_object_or_404(Favorite, user=self.request.user, restaurant=restaurant)


class AdminUserListCreateView(generics.ListCreateAPIView):
	queryset = User.objects.all().order_by('-date_joined')
	permission_classes = [IsAdminPanelRole]

	def get_serializer_class(self):
		if self.request.method == 'POST':
			return AdminUserCreateSerializer
		return AdminUserListSerializer


class AdminUserUpdateView(generics.UpdateAPIView):
	queryset = User.objects.all()
	serializer_class = AdminUserUpdateSerializer
	permission_classes = [IsAdminPanelRole]


class ChangePasswordView(APIView):
	permission_classes = [permissions.IsAuthenticated]

	def post(self, request):
		old_password = request.data.get('old_password', '')
		new_password = request.data.get('new_password', '')

		if not old_password or not new_password:
			return Response({'detail': 'Оба поля обязательны.'}, status=status.HTTP_400_BAD_REQUEST)

		if not request.user.check_password(old_password):
			return Response({'detail': 'Неверный текущий пароль.'}, status=status.HTTP_400_BAD_REQUEST)

		if len(new_password) < 8:
			return Response({'detail': 'Новый пароль должен быть не менее 8 символов.'}, status=status.HTTP_400_BAD_REQUEST)

		request.user.set_password(new_password)
		request.user.save(update_fields=['password'])
		return Response({'detail': 'Пароль успешно изменён.'}, status=status.HTTP_200_OK)


class UserReviewsView(generics.ListAPIView):
	permission_classes = [permissions.IsAuthenticated]
	serializer_class = ReviewReadSerializer

	def get_queryset(self):
		return Review.objects.filter(user=self.request.user).select_related('restaurant').order_by('-created_at')
