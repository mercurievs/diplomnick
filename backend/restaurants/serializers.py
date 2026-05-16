from reviews.models import Review
from reviews.serializers import ReviewReadSerializer
from django.db.models import Q
from rest_framework import serializers
from users.models import User
from users.permissions import has_role_access

from .models import Restaurant


class RestaurantListSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    distance_km = serializers.SerializerMethodField()

    class Meta:
        model = Restaurant
        fields = (
            'id',
            'slug',
            'name',
            'description',
            'address',
            'phone',
            'email',
            'website',
            'image_url',
            'cuisine_type',
            'price_range',
            'rating',
            'total_reviews',
            'popularity',
            'view_count',
            'opening_time',
            'closing_time',
            'latitude',
            'longitude',
            'distance_km',
            'image_url',
            'created_at',
            'updated_at',
        )

    def get_image_url(self, obj):
        request = self.context.get('request')
        if obj.image and request:
            return request.build_absolute_uri(obj.image.url)
        return obj.image_url or None

    def get_distance_km(self, obj):
        value = getattr(obj, 'distance_km', None)
        if value is None:
            return None
        return round(float(value), 2)


class RestaurantDetailSerializer(RestaurantListSerializer):
    reviews = serializers.SerializerMethodField()

    class Meta(RestaurantListSerializer.Meta):
        fields = RestaurantListSerializer.Meta.fields + ('reviews',)

    def get_reviews(self, obj):
        request = self.context.get('request')
        reviews = Review.objects.filter(restaurant=obj).select_related('user')

        if request and request.user.is_authenticated:
            user = request.user
            if has_role_access(user, (User.Role.MODERATOR, User.Role.ADMIN, User.Role.SUPER_ADMIN)):
                pass
            else:
                reviews = reviews.filter(
                    Q(moderation_status=Review.ModerationStatus.APPROVED) | Q(user=user)
                )
        else:
            reviews = reviews.filter(moderation_status=Review.ModerationStatus.APPROVED)

        return ReviewReadSerializer(reviews, many=True).data


class RestaurantWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Restaurant
        fields = (
            'id',
            'name',
            'description',
            'address',
            'phone',
            'email',
            'website',
            'image_url',
            'cuisine_type',
            'price_range',
            'opening_time',
            'closing_time',
            'image',
            'latitude',
            'longitude',
            'popularity',
        )
