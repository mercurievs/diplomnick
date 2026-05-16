from django.urls import path

from .views import ReviewListCreateView, ReviewModerationView

urlpatterns = [
    path('', ReviewListCreateView.as_view(), name='reviews-list-create'),
    path('<int:pk>/moderate/', ReviewModerationView.as_view(), name='reviews-moderate'),
]
