from django.urls import path

from .views import AnalyticsEventCreateView, AnalyticsMyEventsView, AnalyticsOverviewView

urlpatterns = [
    path('events/', AnalyticsEventCreateView.as_view(), name='analytics-event-create'),
    path('me/', AnalyticsMyEventsView.as_view(), name='analytics-my-events'),
    path('overview/', AnalyticsOverviewView.as_view(), name='analytics-overview'),
]
