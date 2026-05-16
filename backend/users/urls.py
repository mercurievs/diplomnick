from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from .views import (
    AdminUserListCreateView,
    AdminUserUpdateView,
    ChangePasswordView,
    FavoriteDestroyView,
    FavoriteListCreateView,
    LoginView,
    RegisterView,
    UserMeView,
    UserReviewsView,
)

urlpatterns = [
    path('register/', RegisterView.as_view(), name='auth-register'),
    path('login/', LoginView.as_view(), name='auth-login'),
    path('refresh/', TokenRefreshView.as_view(), name='token-refresh'),
    path('user/', UserMeView.as_view(), name='auth-user'),
    path('user/reviews/', UserReviewsView.as_view(), name='user-reviews'),
    path('change-password/', ChangePasswordView.as_view(), name='change-password'),
    path('admin/users/', AdminUserListCreateView.as_view(), name='admin-users-list-create'),
    path('admin/users/<int:pk>/', AdminUserUpdateView.as_view(), name='admin-users-update'),
    path('favorites/', FavoriteListCreateView.as_view(), name='favorites-list-create'),
    path('favorites/<slug:slug>/', FavoriteDestroyView.as_view(), name='favorites-destroy'),
]
