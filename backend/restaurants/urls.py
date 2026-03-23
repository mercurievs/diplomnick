from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import RestaurantViewSet

router = DefaultRouter()
router.register('', RestaurantViewSet, basename='restaurants')

urlpatterns = [
    path('', include(router.urls)),
]
