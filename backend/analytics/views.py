from datetime import timedelta

from django.db.models import Count
from django.utils import timezone
from restaurants.models import Restaurant
from reviews.models import Review
from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView
from users.models import User
from users.permissions import IsAnalyticsRole

from .models import AnalyticsEvent
from .serializers import AnalyticsEventCreateSerializer


class AnalyticsEventCreateView(generics.CreateAPIView):
    serializer_class = AnalyticsEventCreateSerializer
    permission_classes = [permissions.AllowAny]

    def get_throttles(self):
        throttle = ScopedRateThrottle()
        throttle.scope = 'analytics_write'
        return [throttle]


class AnalyticsMyEventsView(generics.ListAPIView):
    serializer_class = AnalyticsEventCreateSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return AnalyticsEvent.objects.filter(user=self.request.user).order_by('-created_at')[:100]


class AnalyticsOverviewView(APIView):
    permission_classes = [IsAnalyticsRole]

    def get(self, request):
        since = timezone.now() - timedelta(days=7)

        top_restaurants = list(
            Restaurant.objects.order_by('-view_count').values('slug', 'name', 'view_count')[:5]
        )
        events_summary = list(
            AnalyticsEvent.objects.filter(created_at__gte=since)
            .values('event_type')
            .annotate(total=Count('id'))
            .order_by('-total')
        )

        payload = {
            'restaurants_total': Restaurant.objects.count(),
            'users_total': User.objects.count(),
            'reviews_total': Review.objects.count(),
            'reviews_pending': Review.objects.filter(moderation_status=Review.ModerationStatus.PENDING).count(),
            'reviews_approved': Review.objects.filter(moderation_status=Review.ModerationStatus.APPROVED).count(),
            'events_last_7_days': AnalyticsEvent.objects.filter(created_at__gte=since).count(),
            'top_restaurants_by_views': top_restaurants,
            'events_breakdown_last_7_days': events_summary,
        }

        return Response(payload)
