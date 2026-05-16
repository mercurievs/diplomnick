from rest_framework import serializers

from .models import AnalyticsEvent


class AnalyticsEventCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = AnalyticsEvent
        fields = ('id', 'event_type', 'restaurant_slug', 'payload', 'created_at')
        read_only_fields = ('id', 'created_at')

    def create(self, validated_data):
        request = self.context['request']
        user = request.user if request.user.is_authenticated else None
        return AnalyticsEvent.objects.create(user=user, **validated_data)
